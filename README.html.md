<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>README</title>
  <style>
  table,
  th {
    border: 2px grey solid;
  }

  td {
    border: 0.5px grey solid;
  }

  td,
  th {
    text-align: center;
  }

  .separator {
    background-color: lightgray;
  }

  /* Wymuszenie wyświetlania w jednej linii dla komórki i znaczników pre */


  td[axis="xyz"] pre {
    display: inline;
    margin: 0;
    padding: 0;
    font-family: inherit;
    white-space: normal
      /* Opcjonalnie: jeśli chcesz, aby czcionka w <pre> była taka sama jak w <td> */
  }

  /* Kolory dla poszczególnych osi */
  pre[axis="x"] {
    color: #cc354c;
  }

  pre[axis="y"] {
    color: #54a393;
  }

  pre[axis="z"] {
    color: #3d63c1;
  }

  pre[axis="x"],
  pre[axis="y"],
  pre[axis="z"] {
    font-weight: bold;
  }
  </style>
</head>

<body>
  <table>

    <thead>
      <tr>
        <th colspan="2" rowspan="3">WIERZCHOŁKI</th>
        <th colspan="8">SZEŚCIAN<br />FOREMNY</th>
        <th colspan="6">OŚMIOŚCIAN<br />FOREMNY</th>
      </tr>
      <tr>
        <th>🟪pT″⁻</th>
        <td axis="xyz">(
          <pre axis="x">-λ</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">-λ </pre>)
        </td>
        <th>⬜pU″⁻</th>
        <td axis="xyz">(
          <pre axis="x">λ</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">λ </pre>)
        </td>
        <th>🟫pV″⁻</th>
        <td axis="xyz">(
          <pre axis="x">λ</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">-λ </pre>)
        </td>
        <th>🟨pW″⁻</th>
        <td axis="xyz">(
          <pre axis="x">-λ</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">λ </pre>)
        </td>
        <td>🔴pX⁻</td>
        <td axis="xyz">(
          <pre axis="x">-λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🟢pY⁻</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🔵pZ⁻</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">-λ</pre>)
        </td>
      </tr>
      <tr>
        <th>🟪pT″⁺</th>
        <td axis="xyz">(
          <pre axis="x">λ</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">λ </pre>)
        </td>
        <th>⬜pU″⁺</th>
        <td axis="xyz">(
          <pre axis="x">-λ</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">-λ </pre>)
        </td>
        <th>🟫pV″⁺</th>
        <td axis="xyz">(
          <pre axis="x">-λ</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">λ </pre>)
        </td>
        <th>🟨pW″⁺</th>
        <td axis="xyz">(
          <pre axis="x">λ</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">-λ </pre>)
        </td>
        <td>🔴pX⁺</td>
        <td axis="xyz">(
          <pre axis="x">λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🟢pY⁺</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🔵pZ⁺</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">λ</pre>)
        </td>
      </tr>
      <tr>
        <th colspan="2" rowspan="2">OSIE</th>
        <th colspan="8">OŚMIOŚCIAN<br />FOREMNY</th>
        <th colspan="6">SZEŚCIAN<br />FOREMNY</th>
      </tr>
      <tr>
        <th colspan="2">🟪t</th>
        <th colspan="2">⬜u</th>
        <th colspan="2">🟫v</th>
        <th colspan="2">🟨w</th>
        <th colspan="2">🔴x</th>
        <th colspan="2">🟢y</th>
        <th colspan="2">🔵z</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th rowspan="16">(BOKI)<br />ŚCIANY</th>
        <th rowspan="2">PŁASZC-<br />-ZYZNY</th>
        <td colspan="2">🟪T⁻</td>
        <td colspan="2">⬜U⁻</td>
        <td colspan="2">🟫V⁻</td>
        <td colspan="2">🟨W⁻</td>
        <td colspan="2">🔴X⁻</td>
        <td colspan="2">🟢Y⁻</td>
        <td colspan="2">🔵Z⁻</td>
      </tr>
      <tr>
        <td colspan="2">🟪T⁺</td>
        <td colspan="2">⬜U⁺</td>
        <td colspan="2">🟫V⁺</td>
        <td colspan="2">🟨W⁺</td>
        <td colspan="2">🔴X⁺</td>
        <td colspan="2">🟢Y⁺</td>
        <td colspan="2">🔵Z⁺</td>
      </tr>
      <tr>
        <th rowspan="2">ŚRODKI</th>
        <td>🟪pT⁻</td>
        <td axis="xyz">(
          <pre axis="x">-λ/3</pre>,
          <pre axis="y">-λ/3</pre>,
          <pre axis="z">-λ/3</pre>)
        </td>
        <td>⬜pU⁻</td>
        <td axis="xyz">(
          <pre axis="x">λ/3</pre>,
          <pre axis="y">-λ/3</pre>,
          <pre axis="z">λ/3</pre>)
        </td>
        <td>🟫pV⁻</td>
        <td axis="xyz">(
          <pre axis="x">λ/3</pre>,
          <pre axis="y">λ/3</pre>,
          <pre axis="z">-λ/3</pre>)
        </td>
        <td>🟨pW⁻</td>
        <td axis="xyz">(
          <pre axis="x">-λ/3</pre>,
          <pre axis="y">λ/3</pre>,
          <pre axis="z">λ/3</pre>)
        </td>
        <td>🔴pX⁻</td>
        <td axis="xyz">(
          <pre axis="x">-λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🟢pY⁻</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🔵pZ⁻</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">-λ</pre>)
        </td>
      </tr>
      <tr>
        <td>🟪pT⁺</td>
        <td axis="xyz">(
          <pre axis="x">λ/3</pre>,
          <pre axis="y">λ/3</pre>,
          <pre axis="z">λ/3</pre>)
        </td>
        <td>⬜pU⁺</td>
        <td axis="xyz">(
          <pre axis="x">-λ/3</pre>,
          <pre axis="y">λ/3</pre>,
          <pre axis="z">-λ/3</pre>)
        </td>
        <td>🟫pV⁺</td>
        <td axis="xyz">(
          <pre axis="x">-λ/3</pre>,
          <pre axis="y">-λ/3</pre>,
          <pre axis="z">λ/3</pre>)
        </td>
        <td>🟨pW⁺</td>
        <td axis="xyz">(
          <pre axis="x">λ/3</pre>,
          <pre axis="y">-λ/3</pre>,
          <pre axis="z">-λ/3</pre>)
        </td>
        <td>🔴pX⁺</td>
        <td axis="xyz">(
          <pre axis="x">λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🟢pY⁺</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">0</pre>)
        </td>
        <td>🔵pZ⁺</td>
        <td axis="xyz">(
          <pre axis="x">0</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">λ</pre>)
        </td>
      </tr>


      <!-- Wiersz 1: startuje nagłówek główny (12w), 4 pojedyncze komórki lewe oraz 1. blok prawy (3w) -->
      <tr>
        <th rowspan="12">KRAW-<br />-ĘDZIE</th>
        <td colspan="2">🟪🔵🟢tzy⁺⁺⁺</td>
        <td colspan="2">⬜🔵🟢uzy⁺⁻⁺</td>
        <td colspan="2">🟫🔵🟢vzy⁺⁺⁻</td>
        <td colspan="2">🟨🔵🟢wzy⁺⁻⁻</td>
        <td rowspan="3" colspan="2">🔴🟪xt</td>
        <td rowspan="3" colspan="2">🟢🟪yt</td>
        <td rowspan="3" colspan="2">🔵🟪zt</td>
      </tr>

      <!-- Wiersz 2 -->
      <tr>
        <td colspan="2">🟪🟢🔵tyz⁺⁺⁺</td>
        <td colspan="2">⬜🟢🔵uyz⁺⁺⁻</td>
        <td colspan="2">🟫🟢🔵vyz⁺⁻⁺</td>
        <td colspan="2">🟨🟢🔵wyz⁺⁻⁻</td>
      </tr>

      <!-- Wiersz 3 -->
      <tr>
        <td colspan="2">🟨🔵🟢wzy⁻⁺⁺</td>
        <td colspan="2">🟫🔵🟢vzy⁻⁻⁺</td>
        <td colspan="2">⬜🔵🟢uzy⁻⁺⁻</td>
        <td colspan="2">🟪🔵🟢tzy⁻⁻⁻</td>
      </tr>

      <!-- Wiersz 4: startuje 2. blok prawy (3w) -->
      <tr>
        <td colspan="2">🟨🟢🔵wyz⁻⁺⁺</td>
        <td colspan="2">🟫🟢🔵vyz⁻⁺⁻</td>
        <td colspan="2">⬜🟢🔵uyz⁻⁻⁺</td>
        <td colspan="2">🟪🟢🔵tyz⁻⁻⁻</td>
        <td rowspan="3" colspan="2">🔴⬜xu</td>
        <td rowspan="3" colspan="2">🟢⬜yu</td>
        <td rowspan="3" colspan="2">🔵⬜zu</td>
      </tr>

      <!-- Wiersz 5 -->
      <tr>
        <td colspan="2">🟪🔴🔵txz⁺⁺⁺</td>
        <td colspan="2">⬜🔴🔵uxz⁺⁻⁻</td>
        <td colspan="2">🟫🔴🔵vxz⁺⁻⁺</td>
        <td colspan="2">🟨🔴🔵wxz⁺⁺⁻</td>
      </tr>

      <!-- Wiersz 6 -->
      <tr>
        <td colspan="2">🟪🔵🔴tzx⁺⁺⁺</td>
        <td colspan="2">⬜🔵🔴uzx⁺⁻⁻</td>
        <td colspan="2">🟫🔵🔴vzx⁺⁺⁻</td>
        <td colspan="2">🟨🔵🔴wzx⁺⁻⁺</td>
      </tr>

      <!-- Wiersz 7: startuje 3. blok prawy (3w) -->
      <tr>
        <td colspan="2">⬜🔴🔵uxz⁻⁺⁺</td>
        <td colspan="2">🟪🔴🔵txz⁻⁻⁻</td>
        <td colspan="2">🟨🔴🔵wxz⁻⁻⁺</td>
        <td colspan="2">🟫🔴🔵vxz⁻⁺⁻</td>
        <td rowspan="3" colspan="2">🔴🟫xv</td>
        <td rowspan="3" colspan="2">🟢🟫yv</td>
        <td rowspan="3" colspan="2">🔵🟫zv</td>
      </tr>

      <!-- Wiersz 8 -->
      <tr>
        <td colspan="2">⬜🔵🔴uzx⁻⁺⁺</td>
        <td colspan="2">🟪🔵🔴tzx⁻⁻⁻</td>
        <td colspan="2">🟨🔵🔴wzx⁻⁺⁻</td>
        <td colspan="2">🟫🔵🔴vzx⁻⁻⁺</td>
      </tr>

      <!-- Wiersz 9 -->
      <tr>
        <td colspan="2">🟪🟢🔴tyx⁺⁺⁺</td>
        <td colspan="2">⬜🟢🔴uyx⁺⁺⁻</td>
        <td colspan="2">🟫🟢🔴vyx⁺⁻⁻</td>
        <td colspan="2">🟨🟢🔴wyx⁺⁻⁺</td>
      </tr>

      <!-- Wiersz 10: startuje 4. blok prawy (3w) -->
      <tr>
        <td colspan="2">🟪🔴🟢txy⁺⁺⁺</td>
        <td colspan="2">⬜🔴🟢uxy⁺⁻⁺</td>
        <td colspan="2">🟫🔴🟢vxy⁺⁻⁻</td>
        <td colspan="2">🟨🔴🟢wxy⁺⁺⁻</td>
        <td rowspan="3" colspan="2">🔴🟨xw</td>
        <td rowspan="3" colspan="2">🟢🟨yw</td>
        <td rowspan="3" colspan="2">🔵🟨zw</td>
      </tr>

      <!-- Wiersz 11 -->
      <tr>
        <td colspan="2">🟫🟢🔴vyx⁻⁺⁺</td>
        <td colspan="2">🟨🟢🔴wyx⁻⁺⁻</td>
        <td colspan="2">🟪🟢🔴tyx⁻⁻⁻</td>
        <td colspan="2">⬜🟢🔴uyx⁻⁻⁺</td>
      </tr>

      <!-- Wiersz 12 -->
      <tr>
        <td colspan="2">🟫🔴🟢vxy⁻⁺⁺</td>
        <td colspan="2">🟨🔴🟢wxy⁻⁻⁺</td>
        <td colspan="2">🟪🔴🟢txy⁻⁻⁻</td>
        <td colspan="2">⬜🔴🟢uxy⁻⁺⁻</td>
      </tr>
    </tbody>
    <tbody>
      <tr>
        <th colspan="2" rowspan="12">RZUTY<br />PRZEKĄTNYCH<br />NA ŚCIANY</th>
        <td rowspan="2" colspan="2">🟪🔴tx⁺</td>
        <td rowspan="2" colspan="2">⬜🔴ux⁺</td>
        <td rowspan="2" colspan="2">🟫🔴vx⁺</td>
        <td rowspan="2" colspan="2">🟨🔴wx⁺</td>
        <td rowspan="3" colspan="2">🟪🔴tx⁺=🟨🔴wx⁺</td>
        <td rowspan="3" colspan="2">🟪🟢ty⁺=⬜🟢uy⁺</td>
        <td rowspan="3" colspan="2">🟪🔵tz⁺=🟫🔵vz⁺</td>
      </tr>
      <tr></tr>
      <tr>
        <td rowspan="2" colspan="2">🟪🔴tx⁻</td>
        <td rowspan="2" colspan="2">⬜🔴ux⁻</td>
        <td rowspan="2" colspan="2">🟫🔴vx⁻</td>
        <td rowspan="2" colspan="2">🟨🔴wx⁻</td>
      </tr>
      <tr>
        <td rowspan="3" colspan="2">⬜🔴ux⁺=🟫🔴vx⁺</td>
        <td rowspan="3" colspan="2">🟫🟢vy⁺=🟨🟢wy⁺</td>
        <td rowspan="3" colspan="2">⬜🔵uz⁺=🟨🔵wz⁺</td>
      </tr>
      <tr>
        <td rowspan="2" colspan="2">🟪🟢ty⁺</td>
        <td rowspan="2" colspan="2">⬜🟢uy⁺</td>
        <td rowspan="2" colspan="2">🟫🟢vy⁺</td>
        <td rowspan="2" colspan="2">🟨🟢wy⁺</td>
      </tr>
      <tr></tr>
      <tr>
        <td rowspan="2" colspan="2">🟪🟢ty⁻</td>
        <td rowspan="2" colspan="2">⬜🟢uy⁻</td>
        <td rowspan="2" colspan="2">🟫🟢vy⁻</td>
        <td rowspan="2" colspan="2">🟨🟢wy⁻</td>
        <td rowspan="3" colspan="2">🟨🔴wx⁻=🟪🔴tx⁻</td>
        <td rowspan="3" colspan="2">🟨🟢wy⁻=🟫🟢vy⁻</td>
        <td rowspan="3" colspan="2">🟨🔵wz⁻=⬜🔵uz⁻</td>
      </tr>
      <tr></tr>
      <tr>
        <td rowspan="2" colspan="2">🟪🔵tz⁺</td>
        <td rowspan="2" colspan="2">⬜🔵uz⁺</td>
        <td rowspan="2" colspan="2">🟫🔵vz⁺</td>
        <td rowspan="2" colspan="2">🟨🔵wz⁺</td>
      </tr>
      <tr>
        <td rowspan="3" colspan="2">🟫🔴vx⁻=⬜🔴ux⁻</td>
        <td rowspan="3" colspan="2">⬜🟢uy⁻=🟪🟢ty⁻</td>
        <td rowspan="3" colspan="2">🟫🔵vz⁻=🟪🔵tz⁻</td>
      </tr>
      <tr>
        <td rowspan="2" colspan="2">🟪🔵tz⁻</td>
        <td rowspan="2" colspan="2">⬜🔵uz⁻</td>
        <td rowspan="2" colspan="2">🟫🔵vz⁻</td>
        <td rowspan="2" colspan="2">🟨🔵wz⁻</td>
      </tr>
      <tr></tr>
    </tbody>



    <tbody>
      <tr>
        <th rowspan="14">SYMET-<br />-RALNE<br />ŚCIANY</th>
        <th>PŁASZC-<br />-ZYZNY</th>
        <td colspan="2">🟪T⁰</td>
        <td colspan="2">⬜U⁰</td>
        <td colspan="2">🟫V⁰</td>
        <td colspan="2">🟨W⁰</td>
        <td colspan="2">🔴X⁰</td>
        <td colspan="2">🟢Y⁰</td>
        <td colspan="2">🔵Z⁰</td>
      </tr>
      <tr>
        <th>ŚRODKI</th>

        <td colspan="14" axis="xyz">
          <span>⚫p0</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">0</pre>)
        </td>
      </tr>
      <!-- Wiersz 1: Nagłówek (12w), Środek Blok 1 (2w), Prawa Blok 1 (3w) -->
      <tr>
        <th rowspan="12">KRAW-<br />-ĘDZIE</th>
        <td colspan="2" rowspan="2">🟨🔴wx⁺⁺</td>
        <td colspan="2" rowspan="2">🟪🟢ty⁺⁺</td>
        <td colspan="2" rowspan="2">⬜🔴ux⁺⁻</td>
        <td colspan="2" rowspan="2">🟪🔴tx⁺⁺</td>
        <td colspan="2" rowspan="3">🔵🟢zy⁺</td>
        <td colspan="2" rowspan="3">🔵🔴zx⁺</td>
        <td colspan="2" rowspan="3">🟢🔴yx⁺</td>
      </tr>

      <!-- Wiersz 2: Trwają Środek 1 i Prawa 1 -->
      <tr></tr>

      <!-- Wiersz 3: Startuje Środek Blok 2 (2w). Prawa 1 trwa -->
      <tr>
        <td colspan="2" rowspan="2">🟫🔵vz⁻⁻</td>
        <td colspan="2" rowspan="2">🟨🔵wz⁻⁺</td>
        <td colspan="2" rowspan="2">🟪🔵tz⁻⁻</td>
        <td colspan="2" rowspan="2">⬜🔵uz⁻⁺</td>
      </tr>

      <!-- Wiersz 4: Startuje Prawa Blok 2 (3w). Środek 2 trwa -->
      <tr>
        <td colspan="2" rowspan="3">🔵🟢zy⁻</td>
        <td colspan="2" rowspan="3">🔵🔴zx⁻</td>
        <td colspan="2" rowspan="3">🟢🔴yx⁻</td>
      </tr>

      <!-- Wiersz 5: Startuje Środek Blok 3 (2w). Prawa 2 trwa -->
      <tr>
        <td colspan="2" rowspan="2">⬜🟢uy⁺⁺</td>
        <td colspan="2" rowspan="2">🟫🔴vx⁺⁻</td>
        <td colspan="2" rowspan="2">🟨🟢wy⁺⁻</td>
        <td colspan="2" rowspan="2">🟫🟢vy⁺⁻</td>
      </tr>

      <!-- Wiersz 6: Trwają Środek 3 i Prawa 2 -->
      <tr></tr>

      <!-- Wiersz 7: Startuje Środek Blok 4 (2w) ORAZ Prawa Blok 3 (3w) -->
      <tr>
        <td colspan="2" rowspan="2">🟨🔴wx⁻⁻</td>
        <td colspan="2" rowspan="2">🟪🟢ty⁻⁻</td>
        <td colspan="2" rowspan="2">⬜🔴ux⁻⁺</td>
        <td colspan="2" rowspan="2">🟪🔴tx⁻⁻</td>
        <td colspan="2" rowspan="3">🟢🔵yz⁺</td>
        <td colspan="2" rowspan="3">🔴🔵xz⁺</td>
        <td colspan="2" rowspan="3">🔴🟢xy⁺</td>
      </tr>

      <!-- Wiersz 8: Trwają Środek 4 i Prawa 3 -->
      <tr></tr>

      <!-- Wiersz 9: Startuje Środek Blok 5 (2w). Prawa 3 trwa -->
      <tr>
        <td colspan="2" rowspan="2">🟫🔵vz⁺⁺</td>
        <td colspan="2" rowspan="2">🟨🔵wz⁺⁻</td>
        <td colspan="2" rowspan="2">🟪🔵tz⁺⁺</td>
        <td colspan="2" rowspan="2">⬜🔵uz⁺⁻</td>
      </tr>

      <!-- Wiersz 10: Startuje Prawa Blok 4 (3w). Środek 5 trwa -->
      <tr>
        <td colspan="2" rowspan="3">🟢🔵yz⁻</td>
        <td colspan="2" rowspan="3">🔴🔵xz⁻</td>
        <td colspan="2" rowspan="3">🔴🟢xy⁻</td>
      </tr>

      <!-- Wiersz 11: Startuje Środek Blok 6 (2w). Prawa 4 trwa -->
      <tr>
        <td colspan="2" rowspan="2">⬜🟢uy⁻⁻</td>
        <td colspan="2" rowspan="2">🟫🔴vx⁻⁺</td>
        <td colspan="2" rowspan="2">🟨🟢wy⁻⁺</td>
        <td colspan="2" rowspan="2">🟫🟢vy⁻⁺</td>
      </tr>

      <!-- Wiersz 12: Trwają Środek 6 i Prawa 4 -->
      <tr></tr>
    </tbody>


    <thead>
      <tr>
        <th colspan="16">ŚRODKI KRAWĘDZI i "→" ICH OSIE</th>
      </tr>
    </thead>
    <tbody>
      <!-- Wiersz 1: startuje 1. blok lewy (4w) i 1. blok prawy (3w) -->
      <tr>
        <th colspan="2" rowspan="12">SZEŚCIAN<br />i<br />OŚMIOŚCIAN</th>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟪pTˣ⁰ → 🔴e</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">λ/2</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>⬜pUˣ⁰ → 🔴f</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟫pVˣ⁰ → 🔴f</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">λ/2</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟨pWˣ⁰ → 🔴e</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔴pE⁻ → 🔴e</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">-λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🟢pK⁻ → 🟢k</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">-λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔵pR⁻ → 🔵r</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">0</pre>)
        </td>
      </tr>
      <tr></tr>
      <tr></tr>

      <!-- Wiersz 4: startuje 2. blok prawy -->
      <tr>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔴pE⁺ → 🔴e</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🟢pK⁺ → 🟢k</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔵pR⁺ → 🔵r</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">0</pre>)
        </td>
      </tr>

      <!-- Wiersz 5: startuje 2. blok lewy -->
      <tr>
        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟪pTʸ⁰ → 🟢l</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">λ/2</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>⬜pUʸ⁰ → 🟢l</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟫pVʸ⁰ → 🟢k</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">λ/2</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟨pWʸ⁰ → 🟢k</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>
      </tr>
      <tr></tr>

      <!-- Wiersz 7: startuje 3. blok prawy -->
      <tr>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔴pF⁻ → 🔴f</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🟢pL⁻ → 🟢l</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">-λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔵pS⁻ → 🔵s</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">0</pre>)
        </td>
      </tr>
      <tr></tr>

      <!-- Wiersz 9: startuje 3. blok lewy -->
      <tr>
        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟪pTᶻ⁰ → 🔵r</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">0</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>⬜pUᶻ⁰ → 🔵s</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">0</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟫pVᶻ⁰ → 🔵r</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">0</pre>)
        </td>

        <td rowspan="4" colspan="2" axis="xyz">
          <span>🟨pWᶻ⁰ → 🔵s</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">0</pre>)
        </td>
      </tr>

      <!-- Wiersz 10: startuje 4. blok prawy -->
      <tr>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔴pF⁺ → 🔴f</span>
          <br /> (
          <pre axis="x">0</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">-λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🟢pL⁺ → 🟢l</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">0</pre>,
          <pre axis="z">λ</pre>)
        </td>

        <td rowspan="3" colspan="2" axis="xyz">
          <span>🔵pS⁺ → 🔵s</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">0</pre>)
        </td>
      </tr>
      <tr></tr>
      <tr></tr>
    </tbody>


    <tbody>
      <tr>
        <th rowspan="9">FAZY/<br />ŚCIĘCIA</th>
        <th colspan="15">FAZY/ŚCIĘCIA</th>
      </tr>

      <tr>
        <th colspan="1" rowspan="2">ŚRODKI<br />KRAWĘDZI<br />i "→"<br />ICH
          OSIE
        </th>
        <td axis="xyz">
          <span>🔴pA⁻ → 🔴a</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🔴pB⁻ → 🔴b</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🔴pC⁻ → 🔴c</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🔴pD⁻ → 🔴d</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td rowspan="8" class="separator">&#10240;</td>
        <td axis="xyz">
          <span>🟢pG⁻ → 🟢g</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🟢pH⁻ → 🟢h</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🟢pI⁻ → 🟢i</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🟢pJ⁻ → 🟢j</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td rowspan="8" class="separator">&#10240;</td>
        <td axis="xyz">
          <span>🔵pM⁻ → 🔵m</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">-λ</pre>)
        </td>
        <td axis="xyz">
          <span>🔵pN⁻ → 🔵n</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">λ</pre>)
        </td>
        <td axis="xyz">
          <span>🔵pP⁻ → 🔵p</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">-λ</pre>)
        </td>
        <td axis="xyz">
          <span>🔵pQ⁻ → 🔵q</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">λ</pre>)
        </td>
      </tr>
      <tr>
        <td axis="xyz">
          <span>🔴pA⁺ → 🔴a</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🔴pB⁺ → 🔴b</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🔴pC⁺ → 🔴c</span>
          <br /> (
          <pre axis="x">-λ</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🔴pD⁺ → 🔴d</span>
          <br /> (
          <pre axis="x">λ</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>

        <td axis="xyz">
          <span>🟢pG⁺ → 🟢g</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🟢pH⁺ → 🟢h</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">λ</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🟢pI⁺ → 🟢i</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">λ/2</pre>)
        </td>
        <td axis="xyz">
          <span>🟢pJ⁺ → 🟢j</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">-λ</pre>,
          <pre axis="z">-λ/2</pre>)
        </td>

        <td axis="xyz">
          <span>🔵pM⁺ → 🔵m</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">λ</pre>)
        </td>
        <td axis="xyz">
          <span>🔵pN⁺ → 🔵n</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">λ/2</pre>,
          <pre axis="z">-λ</pre>)
        </td>
        <td axis="xyz">
          <span>🔵pP⁺ → 🔵p</span>
          <br /> (
          <pre axis="x">-λ/2</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">λ</pre>)
        </td>
        <td axis="xyz">
          <span>🔵pQ⁺ → 🔵q</span>
          <br /> (
          <pre axis="x">λ/2</pre>,
          <pre axis="y">-λ/2</pre>,
          <pre axis="z">-λ</pre>)
        </td>
      </tr>

      <tr>
        <th rowspan="2">PŁASZC-<br />-ZYZNY</th>
        <td>🟪T′⁻</td>
        <td>⬜U′⁻</td>
        <td>🟫V′⁻</td>
        <td>🟨W′⁻</td>
        <td>🟪T′⁻</td>
        <td>⬜U′⁻</td>
        <td>🟫V′⁻</td>
        <td>🟨W′⁻</td>
        <td>🟪T′⁻</td>
        <td>⬜U′⁻</td>
        <td>🟫V′⁻</td>
        <td>🟨W′⁻</td>
      </tr>
      <tr>
        <td>🟪T′⁺</td>
        <td>⬜U′⁺</td>
        <td>🟫V′⁺</td>
        <td>🟨W′⁺</td>
        <td>🟪T′⁺</td>
        <td>⬜U′⁺</td>
        <td>🟫V′⁺</td>
        <td>🟨W′⁺</td>
        <td>🟪T′⁺</td>
        <td>⬜U′⁺</td>
        <td>🟫V′⁺</td>
        <td>🟨W′⁺</td>
      </tr>
      <tr>
        <th rowspan="2">ŚRODKI</th>
        <td axis="xyz">
          <span>🟪pT′⁻</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>⬜pU′⁻</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟫pV′⁻</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟨pW′⁻</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟪pT′⁻</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>⬜pU′⁻</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟫pV′⁻</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟨pW′⁻</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟪pT′⁻</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>⬜pU′⁻</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟫pV′⁻</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟨pW′⁻</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
      </tr>
      <tr>
        <td axis="xyz">
          <span>🟪pT′⁺</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>⬜pU′⁺</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟫pV′⁺</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟨pW′⁺</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟪pT′⁺</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>⬜pU′⁺</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟫pV′⁺</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟨pW′⁺</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟪pT′⁺</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>⬜pU′⁺</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟫pV′⁺</span>
          <br /> (
          <pre axis="x">-⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">⅔λ</pre>)
        </td>
        <td axis="xyz">
          <span>🟨pW′⁺</span>
          <br /> (
          <pre axis="x">⅔λ</pre>,
          <pre axis="y">-⅔λ</pre>,
          <pre axis="z">-⅔λ</pre>)
        </td>
      </tr>
      <tr>
        <th rowspan="2">KRAW-<br />-ĘDZIE</th>
        <td>🟪🔴tx⁻⁻</td>
        <td>⬜🔴ux⁻⁺</td>
        <td>🟫🔴vx⁻⁺</td>
        <td>🟨🔴wx⁻⁻</td>
        <td>🟪🟢ty⁻⁻</td>
        <td>⬜🟢uy⁻⁻</td>
        <td>🟫🟢vy⁻⁺</td>
        <td>🟨🟢wy⁻⁺</td>
        <td>🟪🔵tz⁻⁻</td>
        <td>⬜🔵uz⁻⁺</td>
        <td>🟫🔵vz⁻⁻</td>
        <td>🟨🔵wz⁻⁺</td>
      </tr>
      <tr>
        <td>🟪🔴tx⁺⁺</td>
        <td>⬜🔴ux⁺⁻</td>
        <td>🟫🔴vx⁺⁻</td>
        <td>🟨🔴wx⁺⁺</td>
        <td>🟪🟢ty⁺⁺</td>
        <td>⬜🟢uy⁺⁺</td>
        <td>🟫🟢vy⁺⁻</td>
        <td>🟨🟢wy⁺⁻</td>
        <td>🟪🔵tz⁺⁺</td>
        <td>⬜🔵uz⁺⁻</td>
        <td>🟫🔵vz⁺⁺</td>
        <td>🟨🔵wz⁺⁻</td>
      </tr>
    </tbody>




  </table>

</body>

</html>
