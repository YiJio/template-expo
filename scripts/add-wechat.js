// adds WeChat login to this project: npm run add:wechat -- <wechatAppId> <yourdomain.com>
const { execSync } = require('node:child_process');
const fs = require('node:fs');

const [appId, domain] = process.argv.slice(2);
if (!/^wx[0-9a-zA-Z]{10,}$/.test(appId ?? '') || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain ?? '')) {
	console.error('Usage: npm run add:wechat -- wx1234567890abcdef example.com');
	process.exit(1);
}

execSync('npx expo install expo-wechat expo-build-properties', { stdio: 'inherit' });

const config = JSON.parse(fs.readFileSync('app.json', 'utf8'));
const { expo } = config;
const unique = (list) => [...new Set(list)];

expo.scheme = unique([expo.scheme, appId].flat().filter(Boolean));
expo.ios.associatedDomains = unique([...(expo.ios.associatedDomains ?? []), `applinks:${domain}`]);

// keep WeChat's SDK from being stripped out of Android release builds
const proguard = ['com.tencent.mm.opensdk', 'com.tencent.wxop', 'com.tencent.mm.sdk'].map((name) => `-keep class ${name}.** { *; }`).join('\n');
const nameOf = (plugin) => (Array.isArray(plugin) ? plugin[0] : plugin);
expo.plugins = expo.plugins.filter((plugin) => !['expo-wechat', 'expo-build-properties'].includes(nameOf(plugin)));
expo.plugins.push(['expo-build-properties', { android: { extraProguardRules: proguard } }], ['expo-wechat', { enablePay: false }]);
fs.writeFileSync('app.json', `${JSON.stringify(config, null, 2)}\n`);

fs.copyFileSync('extras/wechat/social-buttons.tsx', 'src/components/social-buttons.tsx');

const env = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : '';
if (!env.includes('\nEXPO_PUBLIC_WECHAT_APP_ID=')) {
	fs.appendFileSync('.env', `\n# WeChat login (the AppSecret goes on your server, never here)\nEXPO_PUBLIC_WECHAT_APP_ID=${appId}\nEXPO_PUBLIC_WECHAT_UNIVERSAL_LINK=https://${domain}/\n`);
}

console.log('WeChat added. Next: build a development build (see "WeChat Login" in README.md).');
