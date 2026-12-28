# できた .aab を Google Play のテスト版トラック（内部テスト・クローズドテスト）に上げる
# GitHub Actions の「Android release (Google Play)」から呼ぶ。手元で動かすものではない
#
# 使うもの（環境変数）
#   PLAY_SA_JSON  … サービス アカウントの鍵（JSON の中身まるごと）。GitHub の Secrets から渡す
#   PLAY_TRACK    … internal（内部テスト）か alpha（クローズドテスト）
#   AAB           … 上げる .aab の場所
#   VERSION_NAME  … リリース名（例 1.0）
# リリースノートは app/store/whatsnew/<言語>.txt（例 ja-JP.txt）。1つ500文字まで
#
# 流れ：編集を始める → .aab を上げる → トラックに新しいリリースを入れる → 編集を確定する
import json, os, pathlib, sys

from google.auth.transport.requests import AuthorizedSession
from google.oauth2 import service_account

PACKAGE = 'jp.ritoguide.amami'
API = 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/' + PACKAGE
UPLOAD = 'https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/' + PACKAGE
TRACKS = {'internal': '内部テスト', 'alpha': 'クローズドテスト'}


def stop(msg):
    print('::error::' + msg)
    sys.exit(1)


def check(r, what):
    if r.status_code >= 400:
        try:
            detail = r.json().get('error', {}).get('message', r.text)
        except ValueError:
            detail = r.text
        hint = ''
        if 'version code' in detail.lower():
            hint = '（この版の番号は、もう Play に上がっている）'
        elif r.status_code in (401, 403):
            hint = '（サービス アカウントが Play Console の「ユーザーと権限」に招待されていないか、このアプリの権限がまだ付いていない。招待してから使えるまで、しばらくかかることもある）'
        stop(f'{what}で止まった：{r.status_code} {detail}{hint}')
    return r.json() if r.content else {}


def release_notes():
    notes = []
    for f in sorted(pathlib.Path('app/store/whatsnew').glob('*.txt')):
        text = f.read_text(encoding='utf-8').strip()
        if not text:
            continue
        if len(text) > 500:
            stop(f'{f.name} のリリースノートが500文字をこえている（{len(text)}文字）')
        notes.append({'language': f.stem, 'text': text})
    return notes


def main():
    raw = os.environ.get('PLAY_SA_JSON', '').strip()
    track = os.environ.get('PLAY_TRACK', '')
    aab = os.environ.get('AAB', '')
    name = os.environ.get('VERSION_NAME', '1.0')
    if not raw:
        stop('Secrets に PLAY_SERVICE_ACCOUNT_JSON がまだ無いので、Play に上げられない')
    if track not in TRACKS:
        stop(f'トラックは internal か alpha（{track!r} は使えない）')
    if not os.path.isfile(aab):
        stop(f'{aab} が見つからない')
    try:
        info = json.loads(raw)
        creds = service_account.Credentials.from_service_account_info(
            info, scopes=['https://www.googleapis.com/auth/androidpublisher'])
    except (ValueError, KeyError):
        stop('PLAY_SERVICE_ACCOUNT_JSON が、サービス アカウントの鍵（JSON）の形になっていない。ファイルの中身をまるごと貼り直す')
    s = AuthorizedSession(creds)

    edit = check(s.post(API + '/edits', json={}, timeout=60), '編集を始めるところ')['id']
    with open(aab, 'rb') as f:
        up = check(s.post(UPLOAD + f'/edits/{edit}/bundles', params={'uploadType': 'media'}, data=f,
                          headers={'Content-Type': 'application/octet-stream'}, timeout=600), '.aab を上げるところ')
    code = str(up['versionCode'])
    release = {'name': name, 'versionCodes': [code], 'status': 'completed'}
    notes = release_notes()
    if notes:
        release['releaseNotes'] = notes
    check(s.put(API + f'/edits/{edit}/tracks/{track}', json={'track': track, 'releases': [release]}, timeout=60),
          f'{TRACKS[track]}にリリースを入れるところ')
    r = s.post(API + f'/edits/{edit}:commit', timeout=60)
    later = False
    if r.status_code == 400 and 'changesNotSentForReview' in r.text:
        # 審査に自動で回せないとき（ほかの変更が審査待ちなど）は、確定だけして、審査には Play Console から送る
        r = s.post(API + f'/edits/{edit}:commit', params={'changesNotSentForReview': 'true'}, timeout=60)
        later = True
    check(r, '編集を確定するところ')

    msg = f'{TRACKS[track]}に版の番号 {code}（{name}）を上げた'
    if later:
        msg += '。審査にはまだ送っていないので、Play Console の「公開の概要」から審査に送る'
    print(msg)
    summary = os.environ.get('GITHUB_STEP_SUMMARY')
    if summary:
        with open(summary, 'a', encoding='utf-8') as f:
            f.write(msg + '\n')


if __name__ == '__main__':
    main()
