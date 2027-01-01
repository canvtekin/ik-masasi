// Creates ios/ (Swift packages, no CocoaPods) when missing and applies the game's iPhone settings.
// ios/ is not in git, so every native setting lives here. Safe to run again.
import { createRequire } from 'node:module';
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const CLI = '@capacitor/cli/dist';
const NAVY = { r: 0x0a / 255, g: 0x25 / 255, b: 0x40 / 255 }; // same navy as the Swoop intro's first frame

if (!existsSync('ios')) {
  // `cap add ios --packagemanager SPM` in CLI 7 still asks for CocoaPods, so call it with the setting fixed
  const config = await require(`${CLI}/config`).loadConfig();
  config.ios.packageManager = Promise.resolve('SPM');
  const a = config.cli.assets.ios;
  a.platformTemplateArchive = 'ios-spm-template.tar.gz';
  a.platformTemplateArchiveAbs = resolve(config.cli.assetsDirAbs, a.platformTemplateArchive);
  await require(`${CLI}/tasks/add`).addCommand(config, 'ios');
}

const edit = (file, fn) => {
  const before = readFileSync(file, 'utf8');
  const after = fn(before);
  if (after !== before) writeFileSync(file, after);
};
const version = JSON.parse(readFileSync('package.json', 'utf8')).version;

// iPhone and iPad, iOS 15+ (the lowest this Xcode accepts), version from package.json
edit('ios/App/App.xcodeproj/project.pbxproj', s => s
  .replace(/TARGETED_DEVICE_FAMILY = "?[\d,]+"?;/g, 'TARGETED_DEVICE_FAMILY = "1,2";')
  .replace(/IPHONEOS_DEPLOYMENT_TARGET = [^;]+;/g, 'IPHONEOS_DEPLOYMENT_TARGET = 15.0;')
  .replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${version};`));

// iPhone is portrait only, iPad turns freely (Apple expects that from iPad apps); no non-exempt encryption
// (skips the export question on every upload)
edit('ios/App/App/Info.plist', s => {
  const list = names => `<array>${names.map(n => `\n\t\t<string>UIInterfaceOrientation${n}</string>`).join('')}\n\t</array>`;
  s = s.replace(/(<key>UISupportedInterfaceOrientations<\/key>\s*)<array>[\s\S]*?<\/array>/, `$1${list(['Portrait'])}`)
    .replace(/(<key>UISupportedInterfaceOrientations~ipad<\/key>\s*)<array>[\s\S]*?<\/array>/, `$1${list(['Portrait', 'PortraitUpsideDown', 'LandscapeLeft', 'LandscapeRight'])}`)
    .replace('<string>armv7</string>', '<string>arm64</string>');
  return s.includes('ITSAppUsesNonExemptEncryption') ? s
    : s.replace(/<\/dict>\s*<\/plist>\s*$/, '\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>\n</dict>\n</plist>\n');
});

// Apps built with Xcode 27 quit at launch unless they use the scene life cycle; the Capacitor 7 template does not
edit('ios/App/App/Info.plist', s => s.includes('UIApplicationSceneManifest') ? s
  : s.replace(/<\/dict>\s*<\/plist>\s*$/, `	<key>UIApplicationSceneManifest</key>
	<dict>
		<key>UIApplicationSupportsMultipleScenes</key>
		<false/>
		<key>UISceneConfigurations</key>
		<dict>
			<key>UIWindowSceneSessionRoleApplication</key>
			<array>
				<dict>
					<key>UISceneConfigurationName</key>
					<string>Default Configuration</string>
					<key>UISceneDelegateClassName</key>
					<string>$(PRODUCT_MODULE_NAME).SceneDelegate</string>
					<key>UISceneStoryboardFile</key>
					<string>Main</string>
				</dict>
			</array>
		</dict>
	</dict>
</dict>
</plist>
`));
edit('ios/App/App/AppDelegate.swift', s => s.includes('class SceneDelegate') ? s
  : `${s.trimEnd()}\n\n// The window comes from Main.storyboard (see UIApplicationSceneManifest in Info.plist)\nclass SceneDelegate: UIResponder, UIWindowSceneDelegate {\n    var window: UIWindow?\n}\n`);

// Launch screen: plain navy, so it runs straight into the studio intro
edit('ios/App/App/Base.lproj/LaunchScreen.storyboard', s => s
  .replace(/<imageView key="view"[\s\S]*?<\/imageView>/, `<view key="view" contentMode="scaleToFill" id="snD-IY-ifK">
                        <rect key="frame" x="0.0" y="0.0" width="375" height="667"/>
                        <autoresizingMask key="autoresizingMask" widthSizable="YES" heightSizable="YES"/>
                        <color key="backgroundColor" red="${NAVY.r}" green="${NAVY.g}" blue="${NAVY.b}" alpha="1" colorSpace="custom" customColorSpace="sRGB"/>
                    </view>`)
  .replace(/\s*<image name="Splash"[^>]*\/>/, ''));

copyFileSync('assets/icon.png', 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png');
console.log(`iOS project ready (v${version}).`);
