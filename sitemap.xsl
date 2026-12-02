<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="id">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>XML Sitemap — Merchandise Custom</title>
        <style>
          body {
            font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background-color: #FFF9F7;
            color: #39313A;
            margin: 0;
            padding: 40px 24px;
            line-height: 1.6;
          }
          .wrap {
            max-width: 980px;
            margin: 0 auto;
            background: #FFFFFF;
            border: 1px solid #F0DCE5;
            border-radius: 18px;
            padding: 32px;
            box-shadow: 0 8px 30px rgba(201, 111, 145, 0.10);
          }
          h1 {
            margin: 0 0 8px;
            color: #39313A;
            font-size: 1.75rem;
          }
          p {
            margin: 0 0 24px;
            color: #6E646D;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th, td {
            text-align: left;
            padding: 12px 14px;
            border-bottom: 1px solid #F0DCE5;
            font-size: 0.92rem;
          }
          th {
            background-color: #F8DDE8;
            color: #39313A;
            font-weight: 600;
          }
          a {
            color: #C96F91;
            text-decoration: none;
            font-weight: 500;
          }
          a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>XML Sitemap — Merchandise Custom</h1>
          <p>Daftar URL publik kanonik yang tersedia untuk diindeks mesin pencari dan sistem AI. Total URL: <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/>.</p>
          <table>
            <thead>
              <tr>
                <th>URL Halaman</th>
                <th>Terakhir Diperbarui</th>
                <th>Prioritas</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                  </td>
                  <td><xsl:value-of select="sitemap:lastmod"/></td>
                  <td><xsl:value-of select="sitemap:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
