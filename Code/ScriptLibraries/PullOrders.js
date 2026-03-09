var xmlBatch;
var xmlBatchLogin;
//var bsfdcurl = "https://ctl.my.salesforce.com/services/Soap/c/24.0";
//var bhost = "ctl.my.salesforce.com";
var bsfdcurl = "https://lumn.my.salesforce.com/services/Soap/c/52.0";
var bhost = "lumn.my.salesforce.com";
var bsignonid = "sfdc.interface@centurylink.com.ctl";
var bsfdcpswd = "SFDCapi2014";
var BsessId;
var BTable;
var BAction;
var BData;
var BAPIFieldList='';
var baction;
var brtn;
var BSFDCID;
var BOrderSystemId;
var BOrderNumber;
var BAccountNumber;
var BStatus;
var bSFDCOrderID;
var BupdateType;
var BUKey;
var pnode
var pitems
var rtn
  
 function pulledOrder(BID, BSId, BNbr, BANbr, BStat, BKey, updateType ){
	    debugger
	    xmlBatchLogin = ""
	    xmlBatch = ""	
	    BsessId = ""
	    BAPIFieldList = ""		
		BSFDCID = BID
		BOrderSystemId = BSId
		BOrderNumber = BNbr
		BAccountNumber = BANbr
		BStatus = BStat
		BUKey = BKey
		BupdateType = updateType;
		BData = ""
		if (document.forms[0].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[0].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWTEST') {
           bsfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
           bhost = "test.salesforce.com";
           bsignonid = "sfdc.interface@centurylink.com.ctl.e2e"

        }
       
       BData = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><login xmlns="urn:enterprise.soap.sforce.com"><username>'+ bsignonid +'</username><password>'+ bsfdcpswd +'</password></login></soap:Body></soap:Envelope>'
       BAction = 'login';
       if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
    	   pulledSFDCLogin();
       }
       else {
    	   pulledSFDCLoginOther();
       }
       return rtn
} 

function pulledSFDCLogin() {
	var xmlBatchLogin = new ActiveXObject('MSXML2.XMLHTTP.3.0');
    if (xmlBatchLogin==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
    xmlBatchLogin.onreadystatechange=function(){  
       if (xmlBatchLogin.readyState==4 || xmlBatchLogin.readyState=="complete"){
	     pnode = xmlBatchLogin.responseXML.documentElement; 
         pitems = pnode.getElementsByTagName("detail");
         if (pitems.length > 0){
	        if (getNodeValue2(pnode,'sf:exceptionCode',' ') != '') {
	             rtn = "Error: " + getNodeValue2(pnode,'sf:message','')
                 return;
            }
         }       
	     BsessId = xmlBatchLogin.responseXML.getElementsByTagName("sessionId")[0].text
	     bsfdcurl = xmlBatchLogin.responseXML.getElementsByTagName("serverUrl")[0].text
	    
	     BAction = 'query'
	     var OriAuthorRole = fnc_getrole("AgGetRole", BuildXMLVariables(), document.forms[0].OriginalAuthor.value)
		 if (OriAuthorRole == "CenturyLink") {
			 BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+BAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+BAction+'></soapenv:Body></soapenv:Envelope>'
		 }
		 else if (OriAuthorRole == "BrightSpeed") {
			 BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+BAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@brightspeed.com%' +"'"+'</urn:queryString></urn:'+BAction+'></soapenv:Body></soapenv:Envelope>'
		 }
		 else {
			 BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+BAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+BAction+'></soapenv:Body></soapenv:Envelope>'
		 }
	    // BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+BAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+BAction+'></soapenv:Body></soapenv:Envelope>'
         processTableP()
 	 	 pnode = xmlBatch.responseXML.documentElement 
		 pitems = pnode.getElementsByTagName("queryResponse")
		 userid = getNodeValueP(pitems[0],'sf:Id','')

	     xmlBatch = ""

	     BAPIFieldList = '<SPW_Submitted_By__c>'+userid+'</SPW_Submitted_By__c>'  	 
	     if (BAPIFieldList.length > 0) {
	         BAPIFieldList = BAPIFieldList + '<Order_System_ID__c>'+BOrderSystemId+'</Order_System_ID__c>'
	     }
	     else {
	         BAPIFieldList = '<Order_System_ID__c>'+BOrderSystemId+'</Order_System_ID__c>'  
	     }
         if (BAPIFieldList.length > 0) {
        	       BAPIFieldList = BAPIFieldList + '<Order_Number__c>'+ BOrderNumber +'</Order_Number__c>'
        	   }
        	   else {
        		 BAPIFieldList = '<Order_Number__c>'+BOrderNumber+'</Order_Number__c>'  
        	   }
          if (BAPIFieldList.length > 0) {
      	       BAPIFieldList = BAPIFieldList + '<Billing_Account_Number__c>'+BAccountNumber+'</Billing_Account_Number__c>'
      	   }
      	   else {
      		 BAPIFieldList = '<Billing_Account_Number__c>'+BAccountNumber+'</Billing_Account_Number__c>'  
      	   }
          if (BAPIFieldList.length > 0) {
     	       BAPIFieldList = BAPIFieldList + '<Request_Status__c>'+BStatus+'</Request_Status__c>'
     	   }
     	   else {
     		 BAPIFieldList = '<Request_Status__c>'+BStatus+'</Request_Status__c>'  
     	   }
     BTable = 'Orders__c'
     BOppCase = 'Opportunity__c'     
     if (BupdateType == "update"){
         BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Orders__c"><urn1:Id>'+BUKey+'</urn1:Id>'+BAPIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
    	 BAction = 'update'
    	 respType = 'updateResponse'	 
     }
     else {
    	 BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+BOppCase+'>'+BSFDCID+'</urn1:'+BOppCase+'><RecordTypeId>012F0000000yFwN</RecordTypeId>'+BAPIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
         BAction = 'create'
         respType = 'createResponse' 	 
     }
     
//       	  BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+BOppCase+'>'+BSFDCID+'</urn1:'+BOppCase+'><RecordTypeId>012F0000000yFwN</RecordTypeId>'+BAPIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
          processTableP()
          pnode = xmlBatch.responseXML.documentElement; 
          pitems = pnode.getElementsByTagName("errors");
          if (pitems.length > 0){
	          if (getNodeValueP(pnode,'message','') != '') {
	              rtn = "Error: " + getNodeValueP(pnode,'fields','')+" - "+getNodeValueP(pnode,'statusCode','')
	              return;
              } // end if
          } // end if
          pitems = pnode.getElementsByTagName("faultstring");
          if (pitems.length > 0){
	          if (getNodeValue2(pnode,'faultstring','') != '') {
	              rtn = "Error: " + getNodeValueP(pnode,'faultstring','')
	              return;
              } // end if
          } // end if
          pitems = pnode.getElementsByTagName(respType);
          rtn = getNodeValueP(pitems[0],'id','')

   } // end if 
   } // end function
    
try{
      xmlBatchLogin.open("POST", bsfdcurl , false);
	  xmlBatchLogin.setRequestHeader("User-Agent","MSIE 6.0");
      xmlBatchLogin.setRequestHeader("Content-Type", "text/xml; charset=utf-8");
	  xmlBatchLogin.setRequestHeader("SoapAction","login");
	  xmlBatchLogin.setRequestHeader("Content-Length",BData.length);
	  xmlBatchLogin.setRequestHeader("Host",bhost);
      xmlBatchLogin.send(BData);
    } // end try 
catch (ex){
	 rtn = 'Error: SFDC data update experenced an error. Data update terminated'
     return;

} // end catch
} // end function



function pulledSFDCLoginOther() {
	xmlBatchLogin = new Document();
	if (xmlBatchLogin==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
	var resultXML = fnc_PullOrders("AgPullOrdersSL", BuildXMLVariables(), BAction, BData)
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlBatchLoginParser = new DOMParser();
		xmlBatchLogin = xmlBatchLoginParser.parseFromString(resultXML, "text/html");
	}
	else {
		rtn = 'Error: SFDC data update experenced an error. Data update terminated'
	    return;
	}
		     pnode = xmlBatchLogin.documentElement; 
             pitems = pnode.getElementsByTagName("detail");
             if (pitems.length > 0){
		        if (getNodeValue2(pnode,'sf:exceptionCode',' ') != '') {
		             rtn = "Error: " + getNodeValue2(pnode,'sf:message','')
                     return;
                }
             }       
             BsessId = pnode.getElementsByTagName("sessionId")[0].textContent;
         	 bsfdcurl = pnode.getElementsByTagName("serverUrl")[0].textContent;
		    
		     BAction = 'query'
		     BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+BAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+BAction+'></soapenv:Body></soapenv:Envelope>'
	         processTablePOther()
	 	 	 pnode = xmlBatch.documentElement 
			 pitems = pnode.getElementsByTagName("queryResponse")
			 userid = getNodeValueP(pitems[0],'sf:Id','')

		     xmlBatch = ""
 
		     BAPIFieldList = '<SPW_Submitted_By__c>'+userid+'</SPW_Submitted_By__c>'  	 
		     if (BAPIFieldList.length > 0) {
		         BAPIFieldList = BAPIFieldList + '<Order_System_ID__c>'+BOrderSystemId+'</Order_System_ID__c>'
		     }
		     else {
		         BAPIFieldList = '<Order_System_ID__c>'+BOrderSystemId+'</Order_System_ID__c>'  
		     }
             if (BAPIFieldList.length > 0) {
            	       BAPIFieldList = BAPIFieldList + '<Order_Number__c>'+ BOrderNumber +'</Order_Number__c>'
            	   }
            	   else {
            		 BAPIFieldList = '<Order_Number__c>'+BOrderNumber+'</Order_Number__c>'  
            	   }
              if (BAPIFieldList.length > 0) {
          	       BAPIFieldList = BAPIFieldList + '<Billing_Account_Number__c>'+BAccountNumber+'</Billing_Account_Number__c>'
          	   }
          	   else {
          		 BAPIFieldList = '<Billing_Account_Number__c>'+BAccountNumber+'</Billing_Account_Number__c>'  
          	   }
              if (BAPIFieldList.length > 0) {
         	       BAPIFieldList = BAPIFieldList + '<Request_Status__c>'+BStatus+'</Request_Status__c>'
         	   }
         	   else {
         		 BAPIFieldList = '<Request_Status__c>'+BStatus+'</Request_Status__c>'  
         	   }
         BTable = 'Orders__c'
         BOppCase = 'Opportunity__c'     
         if (BupdateType == "update"){
             BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Orders__c"><urn1:Id>'+BUKey+'</urn1:Id>'+BAPIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
        	 BAction = 'update'
        	 respType = 'updateResponse'	 
         }
         else {
        	 BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+BOppCase+'>'+BSFDCID+'</urn1:'+BOppCase+'><RecordTypeId>012F0000000yFwN</RecordTypeId>'+BAPIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
             BAction = 'create'
             respType = 'createResponse' 	 
         }
         
//           	  BData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+BsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+BOppCase+'>'+BSFDCID+'</urn1:'+BOppCase+'><RecordTypeId>012F0000000yFwN</RecordTypeId>'+BAPIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
              processTablePOther()
              pnode = xmlBatch.documentElement; 
              pitems = pnode.getElementsByTagName("errors");
              if (pitems.length > 0){
		          if (getNodeValueP(pnode,'message','') != '') {
		              rtn = "Error: " + getNodeValueP(pnode,'fields','')+" - "+getNodeValueP(pnode,'statusCode','')
		              return;
                  } // end if
              } // end if
              pitems = pnode.getElementsByTagName("faultstring");
              if (pitems.length > 0){
		          if (getNodeValue2(pnode,'faultstring','') != '') {
		              rtn = "Error: " + getNodeValueP(pnode,'faultstring','')
		              return;
                  } // end if
              } // end if
              pitems = pnode.getElementsByTagName(respType);
              rtn = getNodeValueP(pitems[0],'id','')

} // end function


function processTableP() {
		xmlBatch = new ActiveXObject('MSXML2.XMLHTTP.3.0');
        if (xmlBatch==null)  {
            showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
            return;
        }
        xmlBatch.onreadystatechange=function(){  
           if (xmlBatch.readyState==4 || xmlBatch.readyState=="complete"){
             // alert(xmlHttp.responseXML.xml)
           } // end if
          } // end function        
    try{
          xmlBatch.open("POST", bsfdcurl , false);
		  xmlBatch.setRequestHeader("User-Agent","MSIE 6.0");
          xmlBatch.setRequestHeader("Content-Type", "text/xml; charset=utf-8");
		  xmlBatch.setRequestHeader("SoapAction",BAction);
		  xmlBatch.setRequestHeader("Content-Length",BData.length);
		  xmlBatch.setRequestHeader("Host",bhost);
          xmlBatch.send(BData);
        } // end try 
    catch (ex){
          rtn = 'Error: Unknown SFDC Error, SFDC Update terminated'
          return;
    } // end catch
} // end function

function processTablePOther() {
	xmlBatch = new Document()
	if (xmlBatch==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
	if (BAction == 'query'){
		var OriAuthorRole = fnc_getrole("AgGetRole", BuildXMLVariables(), document.forms[0].OriginalAuthor.value)
	    if (OriAuthorRole == "CenturyLink") {
	    	var OriAuthor = document.forms[0].OriginalAuthor.value + "@centurylink.com%";
	    }
	    else if (OriAuthorRole == "BrightSpeed") {
	    	var OriAuthor = document.forms[0].OriginalAuthor.value + "@brightspeed.com%";
	    }
	    else {
	    	var OriAuthor = document.forms[0].OriginalAuthor.value + "@centurylink.com%";
	    }
		//var OriAuthor = document.forms[0].OriginalAuthor.value + "@centurylink.com";
		var resultXML = fnc_POProcessTable1("AgPullOrdersSL", BuildXMLVariables(), BAction, BData, BsessId, bsfdcurl, OriAuthor)
	}
	else if (BAction == 'update'){
		var resultXML = fnc_POProcessTable2("AgPullOrdersSL", BuildXMLVariables(), BAction, BData, BsessId, bsfdcurl, BUKey, BAPIFieldList)
	}
	else if (BAction == 'create'){
		var resultXML = fnc_POProcessTable3("AgPullOrdersSL", BuildXMLVariables(), BAction, BData, BsessId, bsfdcurl, BOppCase, BSFDCID, BAPIFieldList)
	}
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlHttpParser= new DOMParser();
		xmlBatch = xmlHttpParser.parseFromString(resultXML, "text/html");
		return xmlHttp;
	}
	else {
		rtn = 'Error: Unknown SFDC Error, SFDC Update terminated'
	    return;
	}
}

function fnc_PullOrders(strAgentName, strXMLvariables, strRequestAction, strRequestData) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&strData="+strRequestData;
	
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
	
} //fnc_PullOrders

function fnc_POProcessTable1(strAgentName, strXMLvariables, strRequestAction, strData, strBsessId, strbsfdcurl, strOriAuthor) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&strData="+strData+"&strBsessId="+strBsessId+"&strbsfdcurl="+strbsfdcurl+"&strOriAuthor="+strOriAuthor;
	
	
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
	
} //fnc_POProcessTable1

function fnc_POProcessTable2(strAgentName, strXMLvariables, strRequestAction, strData, strBsessId, strbsfdcurl, strBUKey, strBAPIFieldList) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&strData="+strData+"&strBsessId="+strBsessId+"&strbsfdcurl="+strbsfdcurl+"&strBUKey="+strBUKey+"&strBAPIFieldList="+strBAPIFieldList;
	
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
	
} //fnc_POProcessTable2

function fnc_POProcessTable3(strAgentName, strXMLvariables, strRequestAction, strData, strBsessId, strbsfdcurl, strBOppCase, strBSFDCID, strBAPIFieldList) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&strData="+strData+"&strBsessId="+strBsessId+"&strbsfdcurl="+strbsfdcurl+"&strBOppCase="+strBOppCase+"&strBSFDCID="+strBSFDCID+"&strBAPIFieldList="+strBAPIFieldList;
	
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
	
} //fnc_POProcessTable3

function fnc_getrole(strAgentName, strXMLvariables, struser)
{ 
   strUrl ="https://" + window.location.host+ "/ASPWEB.NSF/"+strAgentName+"?OpenAgent"+"&struser="+struser;

if (document.implementation.createDocument) 
{ 
        objHTTP = new XMLHttpRequest(); 
        objHTTP.open("POST", strUrl, false); 
   } 
   else if (window.ActiveXObject) 
   { 
        objHTTP = new ActiveXObject("Microsoft.XMLHTTP"); 
        objHTTP.open("POST", strUrl, false, "", ""); 
   } 

   objHTTP.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
   objHTTP.send(strXMLvariables);
   
   if (window.DOMParser){
	   var parser=new DOMParser();
	   var xmlDoc = parser.parseFromString(objHTTP.responseText, "text/html");
	   var XMLResponseTextVal = xmlDoc.getElementById("XMLResponseText").innerHTML;
   }
   else {
	    var xml = new ActiveXObject("Microsoft.XMLDOM");
	    xml.async = false;
	    xml.loadXML(objHTTP.responseText);
	    var rolename = xml.xml.split(/<\/?GetRole[^>]*>/g)[1];
	    if (rolename == "CenturyLink" || rolename == "BrightSpeed") {
	    	var XMLResponseTextVal = rolename
	    }
	    else {
	    	var XMLResponseTextVal = "";
	    }	    
   }
	
   resp = XMLResponseTextVal;
   objHTTP = null; 
   return resp; 
}

function getNodeValueP(pnode, tagname, default_val) {
   var elems = pnode.getElementsByTagName(tagname);
   //test to see if tags aren't blank and have some value
   if (elems && elems[0] && elems[0].firstChild && elems[0].firstChild.nodeValue) {
     return elems[0].firstChild.nodeValue;
   }
   return default_val;
}
