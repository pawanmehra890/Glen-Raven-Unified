import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import chokidar from 'chokidar';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function toKebabCase(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

async function loadColors() {
  // Clear the module cache to get fresh values
  const colorsPath = resolve(__dirname, '../tokens/colors.js');
  delete require.cache[colorsPath];

  // Dynamic import to get fresh values
  const { lightColors, darkColors } = await import(
    `../tokens/colors.js?t=${Date.now()}`
  );
  return { lightColors, darkColors };
}

function generateCssVariables(lightColors: any, darkColors: any) {
  const lightVars = Object.entries(lightColors)
    .map(([key, value]) => `  --color-${toKebabCase(key)}: ${value};`)
    .join('\n');

  const darkVars = Object.entries(darkColors)
    .map(([key, value]) => `  --color-${toKebabCase(key)}: ${value};`)
    .join('\n');

  const css = `/* AUTO-GENERATED from packages/ui/src/themes/tokens/colors.ts */
/* DO NOT EDIT MANUALLY */

:root {
${lightVars}
}

.dark {
${darkVars}
}
`;

  return css;
}

async function writeCss() {
  try {
    const { lightColors, darkColors } = await loadColors();
    const css = generateCssVariables(lightColors, darkColors);
    // Navigate from packages/ui/src/themes/utils to apps/web/src
    const outputPath = resolve(
      __dirname,
      '../../../../../apps/web/src/theme.css'
    );

    // Ensure directory exists
    mkdirSync(dirname(outputPath), { recursive: true });

    writeFileSync(outputPath, css, 'utf-8');
    console.log('✅ Generated theme.css at:', outputPath);
  } catch (error) {
    console.error('❌ Error generating theme.css:', error);
    process.exit(1);
  }
}

// Main execution wrapped in async IIFE
(async () => {
  // Generate once on script run
  await writeCss();

  // Watch for changes if --watch flag is passed
  if (process.argv.includes('--watch')) {
    const watcher = chokidar.watch(resolve(__dirname, '../tokens/colors.ts'), {
      persistent: true,
    });

    watcher.on('change', async () => {
      console.log('🔄 colors.ts changed, regenerating theme.css...');
      await writeCss();
    });

    console.log('👀 Watching colors.ts for changes...');
  }
})();
