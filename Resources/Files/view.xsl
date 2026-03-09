<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:template match="/">
  <html>
  <head>
  </head>
  <body>
    <table width="100%" border="0" cellSpacing="0" cellPadding="0">
      <xsl:for-each select="viewentries/viewentry">
      <tr>
        <td width="396"><xsl:value-of select='entrydata[@name="$15"]'/></td>
        <td width="173"><xsl:value-of select='entrydata[@name="ASPContract"]'/></td>
        <td width="173"><xsl:value-of select='entrydata[@name="$5"]'/></td>
        <td width="295"><xsl:value-of select='entrydata[@name="CustAddress"]'/></td>
      </tr>
      </xsl:for-each>
    </table>
  </body>
  </html>
</xsl:template>
</xsl:stylesheet>
