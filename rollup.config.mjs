import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

const dev = !!process.env.ROLLUP_WATCH;

export default {
  input: 'src/index.ts',
  output: {
    file: 'dist/ha-plugin.js',
    format: 'es',
    sourcemap: dev ? 'inline' : false,
  },
  plugins: [
    resolve(),
    typescript({ sourceMap: dev, inlineSources: dev }),
    !dev && terser({ format: { comments: false } }),
  ],
  watch: {
    clearScreen: false,
  },
};
