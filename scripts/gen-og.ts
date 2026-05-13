import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function main() {
  const interBold = readFileSync(
    resolve(__dirname, '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')
  );

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          width: '1200px',
          height: '630px',
          background: '#050507',
          padding: '64px',
          fontFamily: 'Inter',
          position: 'relative',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: '#F01111',
              },
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '32px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      width: '28px',
                      height: '28px',
                      borderRadius: '4px',
                      background: '#F01111',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  },
                },
                {
                  type: 'span',
                  props: {
                    style: {
                      fontFamily: 'Inter',
                      fontWeight: 700,
                      fontSize: '16px',
                      color: '#9A9AA0',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    },
                    children: 'uad36solar.com · a QuiqNest property',
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                fontFamily: 'Inter',
                fontWeight: 900,
                fontSize: '80px',
                color: '#FFFFFF',
                lineHeight: 0.95,
                letterSpacing: '-0.035em',
                marginBottom: '24px',
              },
              children: 'Only owned solar adds value to a home.',
            },
          },
          {
            type: 'div',
            props: {
              style: {
                fontFamily: 'Inter',
                fontWeight: 500,
                fontSize: '20px',
                color: '#9A9AA0',
              },
              children: 'UAD 3.6 mandate: November 2, 2026',
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Inter',
          data: interBold,
          weight: 900,
          style: 'normal',
        },
        {
          name: 'Inter',
          data: interBold,
          weight: 700,
          style: 'normal',
        },
        {
          name: 'Inter',
          data: interBold,
          weight: 500,
          style: 'normal',
        },
      ],
    }
  );

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });
  const png = resvg.render().asPng();
  const outPath = resolve(__dirname, '../public/og-image.png');
  writeFileSync(outPath, png);
  console.log('OG image written to', outPath);
}

main().catch(console.error);
