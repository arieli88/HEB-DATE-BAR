import { build } from 'esbuild';

await build({
  entryPoints: ['src/index.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  globalName: 'HebrewDateCDN',
  outfile: 'dist/hebrew-date.min.js',
  target: ['es2020'],
  charset: 'utf8',
  legalComments: 'none',
  banner: {
    js: '/* hebrew-date-cdn v2.0.0 | github.com/arieli88/HEB-DATE-BAR | MIT */',
  },
});

await build({
  entryPoints: ['src/index.js'],
  bundle: true,
  minify: false,
  format: 'iife',
  globalName: 'HebrewDateCDN',
  outfile: 'dist/hebrew-date.js',
  target: ['es2020'],
  charset: 'utf8',
  legalComments: 'none',
  banner: {
    js: '/* hebrew-date-cdn v2.0.0 | github.com/arieli88/HEB-DATE-BAR | MIT */',
  },
});

console.log('Built dist/hebrew-date.min.js and dist/hebrew-date.js');
