<?xml version="1.0" encoding="ISO-8859-1"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:template match="/">
  <html>
  <body>
    <div id="OrdersDisplay">
    <table width="970" cellSpacing="0" cellPadding="0" >
      <tr>
        <td colspan="6">Order Count: <xsl:value-of select="viewentries/@toplevelentries"/></td> 
      </tr>
      <tr >
        <th>Order Number</th>
        <th>Type Service</th>
        <th>Order System ID</th>
        <th>Due Date</th>
        <th>Circuit/Phone</th>
        <th>Functions</th>
        <th></th>
      </tr>
      <xsl:for-each select="viewentries/viewentry">
      <tr>
        <td width="95">
        <xsl:element name="a">
	    <xsl:attribute name="onclick">javascript:openOrderswindowview('<xsl:value-of select="@unid"/>')</xsl:attribute><xsl:value-of select="entrydata[@name='OrderNumber']"/></xsl:element>
        </td>
        <xsl:choose>
        <xsl:when test="entrydata[@name='TypeService']=' '">
        <td width="515"><xsl:text disable-output-escaping="yes">&amp;nbsp;</xsl:text></td>
        </xsl:when>
        <xsl:otherwise>  
        <td width="515"><xsl:value-of select="entrydata[@name='TypeService']"/></td>
        </xsl:otherwise>
        </xsl:choose>
        <td width="120"><xsl:value-of select="entrydata[@name='OrderSystemID']"/></td>
        <xsl:choose>
        <xsl:when test="entrydata[@name='$47']=' '">
        <td width="85"><xsl:text disable-output-escaping="yes">&amp;nbsp;</xsl:text></td>
        </xsl:when>
        <xsl:otherwise>  
        <td width="85"><xsl:value-of select="entrydata[@name='$47']"/></td>
        </xsl:otherwise>
        </xsl:choose>
        <xsl:choose>
        <xsl:when test="entrydata[@name='CircuitPhone']=' '">
        <td width="100"><xsl:text disable-output-escaping="yes">&amp;nbsp;</xsl:text></td>
        </xsl:when>
        <xsl:otherwise>  
        <td width="100"><xsl:value-of select="entrydata[@name='CircuitPhone']"/></td>
        </xsl:otherwise>
        </xsl:choose>
        <td colspan="2" width="70">
        <xsl:element name="a">
        <xsl:attribute name="class">reset</xsl:attribute>
        <a><xsl:attribute name="href">javascript:DeleteOrders('<xsl:value-of select="normalize-space(entrydata[@name='SFDCOrderID'])"/>','<xsl:value-of select="@unid"/>')</xsl:attribute>Delete</a></xsl:element>
        <xsl:text disable-output-escaping="yes">&#160;</xsl:text><xsl:text disable-output-escaping="yes">&#160;</xsl:text>
        <xsl:element name="a">
        <xsl:attribute name="class">reset</xsl:attribute>
        <a><xsl:attribute name="href">javascript:cloneOrderswindow('<xsl:value-of select="@unid"/>')</xsl:attribute>Clone</a></xsl:element> 
        
 </td> 
	      </tr>
      </xsl:for-each>
    </table>
  </div>
  </body>
  </html>
</xsl:template>
</xsl:stylesheet>