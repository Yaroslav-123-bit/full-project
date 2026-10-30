const { src, dest, watch, series, parallel } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const sourcemaps = require('gulp-sourcemaps');
const browserSync = require('browser-sync').create();
const fs = require('fs');
const path = require('path');

const paths = {
  scss: 'src/scss/**/*.scss',
  html: '*.html',
  js: 'src/js/**/*.js',
  cssOutput: 'dist/css',
  jsOutput: 'dist/js'
};

function styles() {
  return src(paths.scss)
    .pipe(sourcemaps.init())
    .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(sourcemaps.write('.'))
    .pipe(dest(paths.cssOutput))
    .pipe(browserSync.stream());
}

function minifyStyles() {
  return src('src/scss/main.scss')
    .pipe(sass({ outputStyle: 'compressed' }).on('error', sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(cleanCSS())
    .pipe(rename('main.min.css'))
    .pipe(dest(paths.cssOutput));
}

function scripts() {
  return src(paths.js).pipe(dest(paths.jsOutput)).pipe(browserSync.stream());
}

function copyHtml() {
  return src(paths.html).pipe(dest('.')).pipe(browserSync.stream());
}

function serve(done) {
  browserSync.init({
    server: { baseDir: './' },
    port: 3000,
    open: true,
    notify: false
  });
  watch(paths.scss, styles);
  watch(paths.js, scripts);
  watch(paths.html).on('change', browserSync.reload);
  done();
}

function clean(done) {
  for (const folder of ['dist/css', 'dist/js']) {
    if (fs.existsSync(folder)) fs.rmSync(folder, { recursive: true, force: true });
    fs.mkdirSync(folder, { recursive: true });
  }
  done();
}

const build = series(clean, parallel(styles, minifyStyles, scripts));
exports.styles = styles;
exports.minifyStyles = minifyStyles;
exports.scripts = scripts;
exports.clean = clean;
exports.build = build;
exports.default = series(build, serve);
