var qxmlDoc;
var qnode;
var qitems;
var qtemp;
var qroot;
var xmlHttpq;
var histhttp;
//var qsfdcurl = "https://ctl.my.salesforce.com/services/Soap/c/24.0";
//var qhost = "ctl.my.salesforce.com";
var qsfdcurl = "https://lumn.my.salesforce.com/services/Soap/c/52.0";
var qhost = "lumn.my.salesforce.com";
var qsignonid = "sfdc.interface@centurylink.com.ctl";
var qsfdcpswd = "SFDCapi2014";
var qsessId;
var qTable;
var qAction;
var qData;
var qaction;
var action='';
function getSFDCGM(){
	debugger
	qtemp = "";
	qxmlHttp = ""
		if (document.forms[0].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[0].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWTEST') {
	     qsfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
	     qhost = "test.salesforce.com";
	   //  qsignonid = "sfdc.interface@centurylink.com.ctl.e2e";
	     qsignonid = "sfdc.interface@centurylink.com.ctl.itv1";
	     qsfdcpswd = "SFDCapi2014DWqAUqTuAIp2RM25ZEHUHJyQ";
		}	
	qaction = 'login'
    qData = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><login xmlns="urn:enterprise.soap.sforce.com"><username>'+ qsignonid +'</username><password>'+ qsfdcpswd +'</password></login></soap:Body></soap:Envelope>'
    
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0)
    {
    	processTableq()
    	var qnode = xmlHttpq.responseXML.documentElement
    	var qitems = qnode.getElementsByTagName("detail")
    	if (qitems.length > 0){ // #2
    		if (getNodeValueq(qnode,'sf:exceptionCode',' ') != '') { // #3
    			return 'N';
    		} // end if #3
    	}  // end if #2     
    	qsessId = xmlHttpq.responseXML.getElementsByTagName("sessionId")[0].text
    	qsfdcurl = xmlHttpq.responseXML.getElementsByTagName("serverUrl")[0].text
    }
    else
    {
    	processTableqOther()
    	var qnode = xmlHttpq.documentElement
    	var qitems = qnode.getElementsByTagName("detail")
    	if (qitems.length > 0){ // #2
    		if (getNodeValueq(qnode,'sf:exceptionCode',' ') != '') { // #3
    			return 'N';
    		} // end if #3
    	}  // end if #2     
    	qsessId = qnode.getElementsByTagName("sessionId")[0].textContent;
    	qsfdcurl = qnode.getElementsByTagName("serverUrl")[0].textContent;
    }
    	
	table = 'CPE_Request__c'
//	Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>name, Margin_Percent_Calc__c, Revenue_Price_to_Customer__c, Cost_Expense_to_CTL__c, Approval_Type__c, GPM_Order_Type__c, Status__c</fieldList><sObjectType>'+table+'</sObjectType><ids>006F000000J9s01IAB</ids></retrieve></soapenv:Body></soapenv:Envelope>'
	action = 'query'
//	qData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+qsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+action+'><urn:queryString>SELECT Id, Name, Margin_Percent_Calc__c, Revenue_Price_to_Customer__c, Cost_Expense_to_CTL__c, Approval_Type__c, GPM_Order_Type__c, Status__c, LASTMODIFIEDDATE, LASTMODIFIEDBYID from '+table+ ' WHERE Opportunity__c =' + "'" + "006F000000J9s01IAB" + "'"+ ' AND RECORDTYPEID ='+ "'" +'012F0000000yHH5'+ "'" +'</urn:queryString></urn:'+action+'></soapenv:Body></soapenv:Envelope>'
	qData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+qsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+action+'><urn:queryString>SELECT Id, Name, Margin_Percent_Calc__c, Revenue_Price_to_Customer__c, Cost_Expense_to_CTL__c, Approval_Type__c, GPM_Order_Type__c, Status__c, LASTMODIFIEDDATE, LASTMODIFIEDBYID from '+table+ ' WHERE Opportunity__c =' + "'" + document.forms[0].SFDCOppKey.value + "'"+ ' AND RECORDTYPEID ='+ "'" +'012F0000000yHH5'+ "'" +'</urn:queryString></urn:'+action+'></soapenv:Body></soapenv:Envelope>'

	if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0)
	{
		processTableq()
		gmOppNBR = document.forms[0].SFDCOppKey.value
		CreateEditHistory(gmOppNBR, 'GM', escape(xmlHttpq.responseXML.xml)+'   GMRequired: '+document.forms[0].GMRequired.value)
		var qnode = xmlHttpq.responseXML.documentElement
	}
	else
	{
		processTableqOther()
		gmOppNBR = document.forms[0].SFDCOppKey.value
		CreateEditHistoryOther(gmOppNBR, 'GM', escape(histhttp) +'   GMRequired: '+document.forms[0].GMRequired.value)
		var qnode = xmlHttpq.documentElement;
	}
	
    var qitems = qnode.getElementsByTagName("error")
	if (qitems.length > 0) {
		return 'N';
	}
	var qitems = qnode.getElementsByTagName("records");
	if (qitems.length == 0) {return 'N'}
	foundGM = "" 
	for(var q = 0; q <= qitems.length-1; ++q) {
	    qapproved = getNodeValueq(qitems[q],'sf:Status__c','')
		if (qapproved == "Approved") {
		    foundGM = "Y"
			temp = getNodeValueq(qitems[q],'sf:LastModifiedDate','')
			if (temp != '') {
			   if (temp > qtemp) {
				   mth = Number(temp.substring(5,7))-1
				   var d = new Date(temp.substring(0,4), mth.toString(), temp.substring(8,10), temp.substring(11,13), temp.substring(14,16), temp.substring(17,19)); 
//			       var d = new Date(temp.substring(0,4), temp.substring(5,7), temp.substring(8,10), temp.substring(11,13), temp.substring(14,16), temp.substring(17,19)); 
			       var dd = formatDate(d,"yyyy/MM/dd hh:mm:ss a") 
			       qtemp = temp 
			       qid = getNodeValueq(qitems[q],'sf:Id','')
		           qOrder = getNodeValueq(qitems[q],'sf:GPM_Order_Type__c','')
		           qKey = getNodeValueq(qitems[q],'sf:LastModifiedById','') 
		           qApprovedDt = dd
		           qApproveTyp = getNodeValueq(qitems[q],'sf:Approval_Type__c','')
		           qMarginPct = getNodeValueq(qitems[q],'sf:Margin_Percent_Calc__c','')
		           qCustPrice = getNodeValueq(qitems[q],'sf:Revenue_Price_to_Customer__c','')
		           qCTLCost = getNodeValueq(qitems[q],'sf:Cost_Expense_to_CTL__c','')
		           qStatus = getNodeValueq(qitems[q],'sf:Status__c','')
	               qName = getNodeValueq(qitems[q],'sf:Name','')
			  } // end if	   
		   } // end if	   
        } //end if
	else {
	        if (foundGM != "Y") {
			    foundGM = "N"
	        }   
	  
	  }

	} //end for	
		if (foundGM == "Y") {
			// blank out existing incase the product category changed on resubmit
			  document.forms[0].SFDCGMKey.value = ''
				  
	          document.forms[0].CPEGMRequestID.value = ''
	          document.forms[0].CPEGMOrderType.value = ''
	          document.forms[0].CPEGMApprovedBy.value = ''
	          document.forms[0].CPEGMApprovedDt.value = ''
	          document.forms[0].CPEGMApprovalType.value = ''
	          document.forms[0].CPEGMMargin.value = ''
	          document.forms[0].CPEGMPrice.value = ''
	          document.forms[0].CPEGMCost.value = ''
	          
	    	  document.forms[0].CenturionGMRequestID.value = ''
	    	  document.forms[0].CenturionGMOrderType.value = ''
	    	  document.forms[0].CenturionGMApprovedBy.value = ''
	    	  document.forms[0].CenturionGMApprovedDt.value = ''
	    	  document.forms[0].CenturionGMApprovalType.value = ''
	    	  document.forms[0].CenturionGMMargin.value = ''
	    	  document.forms[0].CenturionGMPrice.value = ''
	    	  document.forms[0].CenturionGMCost.value = ''	  
	          // check for centuryion only package	
		      qData = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+qsessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Name</fieldList><sObjectType>User</sObjectType><ids>'+ qKey+'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
		      qaction = 'retrieve'
		    	  
		      if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0)
		      {
		    	  processTableq()
			      var qnode = xmlHttpq.responseXML.documentElement;
		      }
		      else
		      { 	  
		    	  processTableqOther()
		          var qnode = xmlHttpq.documentElement;
		      }
              
			  var qitems = qnode.getElementsByTagName("retrieveResponse");
        	  qApprovedBy = getNodeValueq(qitems[0],'sf:Name','') 	  
	        	  
	        	  
			  if (document.forms[0].ProductCategory[0].checked == false && document.forms[0].ProductCategory[2].checked == false && document.forms[0].ProductCategory[3].checked == false && document.forms[0].ProductCategory[1].checked == true) {
				   document.forms[0].SFDCGMKey.value = qid 
		           document.forms[0].CenturionGMRequestID.value = qName
		           document.forms[0].CenturionGMOrderType.value = qOrder
		           document.forms[0].CenturionGMApprovedBy.value = qApprovedBy
		           document.forms[0].CenturionGMApprovedDt.value = qApprovedDt
		           document.forms[0].CenturionGMApprovalType.value = qApproveTyp
		           document.forms[0].CenturionGMMargin.value = qMarginPct
		           document.forms[0].CenturionGMPrice.value = qCustPrice
		           document.forms[0].CenturionGMCost.value = qCTLCost
			  }
			  else {
				   document.forms[0].SFDCGMKey.value = qid 
		           document.forms[0].CPEGMRequestID.value = qName
		           document.forms[0].CPEGMOrderType.value = qOrder
		           document.forms[0].CPEGMApprovedBy.value = qApprovedBy
		           document.forms[0].CPEGMApprovedDt.value = qApprovedDt
		           document.forms[0].CPEGMApprovalType.value = qApproveTyp
		           document.forms[0].CPEGMMargin.value = qMarginPct
		           document.forms[0].CPEGMPrice.value = qCustPrice
		           document.forms[0].CPEGMCost.value = qCTLCost
			  }
	}
	return foundGM;	
}


function processTableq() {
	    xmlHttpq = new ActiveXObject('MSXML2.XMLHTTP.3.0');
        if (xmlHttpq==null)  {
            showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
            return;
        }
        xmlHttpq.onreadystatechange=function(){  
           if (xmlHttpq.readyState==4 || xmlHttpq.readyState=="complete"){
             // alert(xmlHttpq.responseXML.xml)
           } // end if
          } // end function        
    try{
          xmlHttpq.open("POST", qsfdcurl , false);
		  xmlHttpq.setRequestHeader("User-Agent","MSIE 6.0");
          xmlHttpq.setRequestHeader("Content-Type", "text/xml; charset=utf-8");
		  xmlHttpq.setRequestHeader("SoapAction",qaction);
   	      xmlHttpq.setRequestHeader("Content-Length",qData.length);
		  xmlHttpq.setRequestHeader("Host",qhost);
          xmlHttpq.send(qData);
        } // end try 
    catch (ex){
    	showDialog('Warning',ex.description+"<br>"+ex.message+"<br>"+ex.number+"<br>"+sfdcurl+"<br>"+signonid+"<br>"+sfdcpswd,'warning','N','N','Y')
        return;
    } // end catch
} // end function

function processTableqOther() {
	xmlHttpq = new Document();
	histhttp = fnc_createXMLHttpRequest();
	if (xmlHttpq==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
	if (qaction == 'login' && action != 'query'){
		var resultXML = fnc_SGMProcessTable1("AgSFDCSOAPGM", BuildXMLVariables(), qaction, action, qData)
	}
	else if (qaction == 'login' && action == 'query'){
		var SFDCOppKey = document.forms[0].SFDCOppKey.value;
		var resultXML = fnc_SGMProcessTable2("AgSFDCSOAPGM", BuildXMLVariables(), qaction, action, qData, qsessId, qsfdcurl, table, SFDCOppKey)
	}
	else if (qaction == 'retrieve'){
		var resultXML = fnc_SGMProcessTable3("AgSFDCSOAPGM", BuildXMLVariables(), qaction, action, qData, qsessId, qsfdcurl, qKey)
	}
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlHttpqParser= new DOMParser();
		xmlHttpq = xmlHttpqParser.parseFromString(resultXML, "text/html");
		histhttp = resultXML;
		return xmlHttpq;
	}
	else {
		showDialog('Warning',ex.description+"<br>"+ex.message+"<br>"+ex.number+"<br>"+sfdcurl+"<br>"+signonid+"<br>"+sfdcpswd,'warning','N','N','Y')
        return;
	}
}

function fnc_SGMProcessTable1(strAgentName, strXMLvariables, strRequestAction, straction1, strRequestData) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&straction1="+straction1+"&strData="+strRequestData;
	
	//This "If" condition tests the browser (for Mozzilla, non IE). 
	if (document.implementation.createDocument) 
	{ 
	  objHTTP = new XMLHttpRequest(); 
	  objHTTP.open("POST", strSFDCAGUrl, false); 
	} 
	else if (window.ActiveXObject) 
	{ 
	  objHTTP = new ActiveXObject("Microsoft.XMLHTTP"); 
	  objHTTP.open("POST", strSFDCAGUrl, false, "", "");
	} 
	objHTTP.setRequestHeader("Content-type", "application/x-www-form-urlencoded"); 
	objHTTP.send(strXMLvariables); 
	
	var parser=new DOMParser();
	var xmlDoc = parser.parseFromString(objHTTP.responseText, "text/html");
	var XMLResponseTextVal = xmlDoc.getElementById("XMLResponseText").innerHTML;

	objHTTP = null;

	if (XMLResponseTextVal != "" && XMLResponseTextVal != null && XMLResponseTextVal != "undefined" && XMLResponseTextVal != "Error" && XMLResponseTextVal != undefined && XMLResponseTextVal != "null"){
		 return XMLResponseTextVal;
	}else{
		return "";
	}	
} //fnc_SGMProcessTable1

function fnc_SGMProcessTable2(strAgentName, strXMLvariables, strRequestAction, straction1, strData, strqsessId, strqsfdcurl, strtable, strSFDCOppKey) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&straction1="+straction1+"&strData="+strData+"&strqsessId="+strqsessId+"&strqsfdcurl="+strqsfdcurl+"&strtable="+strtable+"&strSFDCOppKey="+strSFDCOppKey;
	
	//This "If" condition tests the browser (for Mozzilla, non IE). 
	if (document.implementation.createDocument) 
	{ 
	  objHTTP = new XMLHttpRequest(); 
	  objHTTP.open("POST", strSFDCAGUrl, false); 
	} 
	else if (window.ActiveXObject) 
	{ 
	  objHTTP = new ActiveXObject("Microsoft.XMLHTTP"); 
	  objHTTP.open("POST", strSFDCAGUrl, false, "", "");
	} 
	objHTTP.setRequestHeader("Content-type", "application/x-www-form-urlencoded"); 
	objHTTP.send(strXMLvariables); 

	var parser=new DOMParser();
	var xmlDoc = parser.parseFromString(objHTTP.responseText, "text/html");
	var XMLResponseTextVal = xmlDoc.getElementById("XMLResponseText").innerHTML;

	objHTTP = null;

	if (XMLResponseTextVal != "" && XMLResponseTextVal != null && XMLResponseTextVal != "undefined" && XMLResponseTextVal != "Error" && XMLResponseTextVal != undefined && XMLResponseTextVal != "null"){
		 return XMLResponseTextVal;
	}else{
		return "";
	}
	
} //fnc_SGMProcessTable2

function fnc_SGMProcessTable3(strAgentName, strXMLvariables, strRequestAction, straction1, strData, strqsessId, strqsfdcurl, strqkey) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&straction1="+straction1+"&strData="+strData+"&strqsessId="+strqsessId+"&strqsfdcurl="+strqsfdcurl+"&strqkey="+strqkey;
	
	//This "If" condition tests the browser (for Mozzilla, non IE). 
	if (document.implementation.createDocument) 
	{ 
	  objHTTP = new XMLHttpRequest(); 
	  objHTTP.open("POST", strSFDCAGUrl, false); 
	} 
	else if (window.ActiveXObject) 
	{ 
	  objHTTP = new ActiveXObject("Microsoft.XMLHTTP"); 
	  objHTTP.open("POST", strSFDCAGUrl, false, "", "");
	} 
	objHTTP.setRequestHeader("Content-type", "application/x-www-form-urlencoded"); 
	objHTTP.send(strXMLvariables); 

	var parser=new DOMParser();
	var xmlDoc = parser.parseFromString(objHTTP.responseText, "text/html");
	var XMLResponseTextVal = xmlDoc.getElementById("XMLResponseText").innerHTML;

	objHTTP = null;

	if (XMLResponseTextVal != "" && XMLResponseTextVal != null && XMLResponseTextVal != "undefined" && XMLResponseTextVal != "Error" && XMLResponseTextVal != undefined && XMLResponseTextVal != "null"){
		 return XMLResponseTextVal;
	}else{
		return "";
	}
	
} //fnc_SGMProcessTable3

function getNodeValueq(qnode, tagname, default_val) {
   var elems = qnode.getElementsByTagName(tagname);
   //test to see if tags aren't blank and have some value
   if (elems && elems[0] && elems[0].firstChild && elems[0].firstChild.nodeValue) {
     return elems[0].firstChild.nodeValue;
   }
   return default_val;
}

function CreateEditHistory(XMLContract, XMLCallType, XMLReturned) {
	var xmlHttp3 = new ActiveXObject("MSXML2.XMLHTTP")
	//   var xmlHttp3 = fnc_createXMLHttpRequest();
	   
	   xmlHttp3.onreadystatechange=function(){  
	      if (xmlHttp3.readyState==4 || xmlHttp3.readyState=="complete"){
	          //alert(xmlHttp3.responseXML.xml)
	      } // end if 
	   } // end function
	        
	    try{
	          url = "https://kcmktp01/SPWEditHist.nsf/EditHistory?OpenWebService"
	          Data ='<?xml version="1.0" encoding="UTF-8" standalone="no"?><SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/" xmlns:apachesoap="http://xml.apache.org/xml-soap" xmlns:impl="urn:DefaultNamespace" xmlns:intf="urn:DefaultNamespace" xmlns:soapenc="http://schemas.xmlsoap.org/soap/encoding/" xmlns:wsdl="http://schemas.xmlsoap.org/wsdl/" xmlns:wsdlsoap="http://schemas.xmlsoap.org/wsdl/soap/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" ><SOAP-ENV:Body><mns:create_EditHistory xmlns:mns="urn:DefaultNamespace" SOAP-ENV:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><Contract xsi:type="xsd:string">'+XMLContract+' </Contract><CType xsi:type="xsd:string">'+XMLCallType+'</CType><xXML xsi:type="xsd:string">'+XMLReturned+'</xXML></mns:create_EditHistory></SOAP-ENV:Body></SOAP-ENV:Envelope>';
	          xmlHttp3.open("POST", url , true);
	         xmlHttp3.setRequestHeader("Content-Type", "text/xml");
	  	     xmlHttp3.setRequestHeader("SOAPAction", "create_EditHistory");
	          xmlHttp3.send(Data);
	       } // end try 
	    catch (ex){
		    alert("Error")
	      } // end catch         
	  } // end function

function CreateEditHistoryOther(XMLContract, XMLCallType, XMLReturned) {
	xmlHttp3 = new Document();
	if (xmlHttp3==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
	XMLContract = document.forms[0].SFDCOppKey.value;
	XMLCallType = "GM";
	XMLReturned = escape(histhttp) +'   GMRequired: '+document.forms[0].GMRequired.value;
	
	var resultXML = fnc_EditHistory("AgCreateEditHistory", BuildXMLVariables(), XMLContract, XMLCallType, XMLReturned)
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlHttpParser= new DOMParser();
		xmlHttp3= xmlHttpParser.parseFromString(resultXML, "text/html");
		return xmlHttp3;
	}
	else {
		//alert("error")
	    return;
	}
}

function fnc_EditHistory(strAgentName, strXMLvariables, strXMLContract, strXMLCallType, strXMLReturned) 
	{ 
		debugger;
		var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strXMLContract="+strXMLContract+"&strXMLCallType="+strXMLCallType+"&strXMLReturned="+strXMLReturned;
		
		//This "If" condition tests the browser (for Mozzilla, non IE). 
		if (document.implementation.createDocument) 
		{ 
		  objHTTP = new XMLHttpRequest(); 
		  objHTTP.open("POST", strSFDCAGUrl, false); 
		} 
		else if (window.ActiveXObject) 
		{ 
		  objHTTP = new ActiveXObject("Microsoft.XMLHTTP"); 
		  objHTTP.open("POST", strSFDCAGUrl, false, "", "");
		} 
		objHTTP.setRequestHeader("Content-type", "application/x-www-form-urlencoded"); 
		objHTTP.send(strXMLvariables); 

		var parser=new DOMParser();
		var xmlDoc = parser.parseFromString(objHTTP.responseText, "text/html");
		var elem = xmlDoc.getElementById("XMLResponseText");
		if(typeof elem != null && elem != "undefined" && elem != "null" && elem != null) {
			var XMLResponseTextVal = xmlDoc.getElementById("XMLResponseText").innerHTML;
		}
		else{
			var XMLResponseTextVal = ""
		}
		

		objHTTP = null;

		if (XMLResponseTextVal != "" && XMLResponseTextVal != null && XMLResponseTextVal != "undefined" && XMLResponseTextVal != "Error" && XMLResponseTextVal != undefined && XMLResponseTextVal != "null"){
			 return XMLResponseTextVal;
		}else{
			return "";
		}
		
	} //fnc_EditHistory
