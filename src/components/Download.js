function Download({ year, deposits }) {
  const handleDownload = () => {
    const y = year === 25 ? "25" : "26";

    let html = `
      <html>
      <head>
        <meta charset="UTF-8" />
        <style>
          @page {
            size: A4 landscape;
            margin: 5mm;
          }

          body {
            font-family: Arial, "Noto Sans Bengali", sans-serif;
          }

          table {
            border-collapse: collapse;
            width: 100%;
          }

          th, td {
            border: 1px solid #000;
            padding: 6px;
            text-align: center;
            font-size: 12px;
          }

          th {
            background: #f2f2f2;
          }
        </style>
      </head>
      <body>
        <h2>Deposits Report - 20${year}</h2>
        <table>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Jan</th><th>Feb</th><th>Mar</th><th>Apr</th>
            <th>May</th><th>Jun</th><th>Jul</th><th>Aug</th>
            <th>Sep</th><th>Oct</th><th>Nov</th><th>Dec</th>
            <th>Total</th>
          </tr>
    `;

    deposits.forEach((m) => {
      if (!m.name) return;

      html += `
        <tr>
          <td>DP-${m.sn < 10 ? "0" + m.sn : m.sn}</td>
          <td>${m.name}</td>
          <td>${m[`jan_${y}`]}</td>
          <td>${m[`feb_${y}`]}</td>
          <td>${m[`mar_${y}`]}</td>
          <td>${m[`apr_${y}`]}</td>
          <td>${m[`may_${y}`]}</td>
          <td>${m[`jun_${y}`]}</td>
          <td>${m[`jul_${y}`]}</td>
          <td>${m[`aug_${y}`]}</td>
          <td>${m[`sep_${y}`]}</td>
          <td>${m[`oct_${y}`]}</td>
          <td>${m[`nov_${y}`]}</td>
          <td>${m[`dec_${y}`]}</td>
          <td>${m[`total_${y}`]}</td>
        </tr>
      `;
    });

    html += `
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([html], {
      type: "application/msword;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Deposits_20${year}_Landscape.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="text-center my-4">
      <button className="btn btn-primary fs-4" onClick={handleDownload}>
        Download DOC
      </button>
    </div>
  );
}

export default Download;
