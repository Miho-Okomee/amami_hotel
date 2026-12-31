# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# If your project uses WebView with JS, uncomment the following
# and specify the fully qualified class name to the JavaScript interface
# class:
#-keepclassmembers class fqcn.of.javascript.interface.for.webview {
#   public *;
#}

# Uncomment this to preserve the line number information for
# debugging stack traces.
#-keepattributes SourceFile,LineNumberTable

# If you keep the line number information, uncomment this to
# hide the original source file name.
#-renamesourcefileattribute SourceFile

# ---- 奄美大好き（2026年12月に R8 の縮め・難読化を入れたときに足したもの） ----
# クラッシュの報告で、どのファイルの何行目かが分かるように行番号を残す（名前は .aab の中の対応表で戻す）
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Capacitor のプラグインは、JavaScript から名前で呼ばれる。Capacitor 本体が持つ決まりに加えて、
# このアプリで使うプラグイン（広告・共有）の部品は、名前ごと全部残す（小さいので割合への影響はわずか）
-keep class com.getcapacitor.community.admob.** { *; }
-keep class com.capacitorjs.plugins.share.** { *; }
