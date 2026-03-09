var OxmlHttp;
//var Osfdcurl = "https://ctl.my.salesforce.com/services/Soap/c/24.0";
//var Ohost = "ctl.my.salesforce.com";
var Osfdcurl = "https://lumn.my.salesforce.com/services/Soap/c/52.0";
var Ohost = "lumn.my.salesforce.com";
var Osignonid = "sfdc.interface@centurylink.com.ctl";
//var Osfdcpswd = "SFDCapi2014DWqAUqTuAIp2RM25ZEHUHJyQ";
var Osfdcpswd = "SFDCapi2014";
var Ortn;
var OrderKey;
var OUnid;
 
function DeleteOrders(OKey, Oid) {
	debugger
	var r=confirm("Once this Order is deleted it can not be recovered and will have to be reentered in SPW");
	if (r==true)
	  {
	    OrderKey = OKey;
		OUnid = Oid;
		if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
		OrdersDelete();
		}
		else {
			OrdersDeleteOther();
		}
	  }
	else
	  {
	  alert("Order Deletion canceled at your request");
	  }
 
}

function OrdersDelete(){
	if (document.forms[0].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[0].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWTEST') {
	 Osfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
	 Ohost = "test.salesforce.com";
     //Osignonid = "sfdc.interface@centurylink.com.ctl.e2e"
     Osignonid = "sfdc.interface@centurylink.com.ctl.itv1";
     Osfdcpswd = "SFDCapi2014DWqAUqTuAIp2RM25ZEHUHJyQ";
}

OData = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><login xmlns="urn:enterprise.soap.sforce.com"><username>'+ Osignonid +'</username><password>'+ Osfdcpswd +'</password></login></soap:Body></soap:Envelope>'
OAction = 'login'
processTable4()
var enode = OxmlHttp.responseXML.documentElement; 
var eitems = enode.getElementsByTagName("detail");
if (eitems.length > 0){
   if (getNodeValue2(enode,'sf:exceptionCode',' ') != '') {
	   showDialog('SFDC Delete Failure','SFDC Error encountered: ' + getNodeValue2(enode,'sf:exceptionCode',' '),'error','N','N','Y')

      return ;
   }
}       	
UsessId = OxmlHttp.responseXML.getElementsByTagName("sessionId")[0].text;
Osfdcurl = OxmlHttp.responseXML.getElementsByTagName("serverUrl")[0].text;

//OData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:delete><urn:ids>'+OrderKey+'</urn:ids></urn:delete></soapenv:Body></soapenv:Envelope>'       
  OData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:delete><urn:ids>'+OrderKey+'</urn:ids></urn:delete></soapenv:Body></soapenv:Envelope>'
OAction = 'delete'	
processTable4()
var enode = OxmlHttp.responseXML.documentElement; 
var eitems = enode.getElementsByTagName("deleteResponse");
if (eitems.length > 0){
   if (getNodeValue2(enode,'message',' ') != 'entity is deleted' && getNodeValue2(enode,'message',' ') != ' ') {
	   showDialog('SFDC Delete Failure','SFDC Error encountered: ' + getNodeValue2(enode,'message',' '),'error','N','N','Y')
       return;
   }
}       		
	
OxmlHttp = new ActiveXObject("MSXML2.XMLHTTP")
OxmlHttp.onreadystatechange=function(){ 
	if ((OxmlHttp.readyState==4 || OxmlHttp.readyState=="complete") && OxmlHttp.status == 200) {
    rtn = OxmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].text;
    if (rtn == "Success") {
    	alert('The selected Order has been deleted. The list of Orders will refresh when you close this message')
        loadOrdersXML(document.forms[0].SFDCOppKey.value) 
    }
    else { 
        alert('The selected Order could not be deleted')
    }
//    loadOrdersXML(document.forms[0].SFDCOppKey.value) 

} // end if 
} // end function
try{
   url = "/aspweb.nsf/DeleteFromSPW?OpenWebService"
   Data ='<?xml version="1.0" encoding="UTF-8" standalone="no"?><SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/" xmlns:apachesoap="http://xml.apache.org/xml-soap" xmlns:impl="urn:DefaultNamespace" xmlns:intf="urn:DefaultNamespace" xmlns:soapenc="http://schemas.xmlsoap.org/soap/encoding/" xmlns:wsdl="http://schemas.xmlsoap.org/wsdl/" xmlns:wsdlsoap="http://schemas.xmlsoap.org/wsdl/soap/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" ><SOAP-ENV:Body><mns:RemoveDocument xmlns:mns="urn:DefaultNamespace" SOAP-ENV:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><Unid xsi:type="xsd:string">'+OUnid+'</Unid></mns:RemoveDocument></SOAP-ENV:Body></SOAP-ENV:Envelope>';
   OxmlHttp.open("POST", url , false);
   OxmlHttp.setRequestHeader("Content-Type", "text/xml");
   OxmlHttp.setRequestHeader("SOAPAction", "RemoveDocument");
   OxmlHttp.send(Data);
   } // end try 
catch (ex){
    alert(ex)
} // end catch
}// end function

function OrdersDeleteOther(){	
debugger;
if (document.forms[0].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[0].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWTEST') {
	 Osfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
	 Ohost = "test.salesforce.com";
     Osignonid = "sfdc.interface@centurylink.com.ctl.e2e"
     //Osignonid = "sfdc.interface@centurylink.com.ctl.itv1";
}

OData = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><login xmlns="urn:enterprise.soap.sforce.com"><username>'+ Osignonid +'</username><password>'+ Osfdcpswd +'</password></login></soap:Body></soap:Envelope>';
OAction = 'login';
processTable4Other();
var enode = OxmlHttp.documentElement; 
var eitems = enode.getElementsByTagName("detail");
if (eitems.length > 0){
	   if (getNodeValue2(enode,'sf:exceptionCode',' ') != '') {
		   showDialog('SFDC Delete Failure','SFDC Error encountered: ' + getNodeValue2(enode,'sf:exceptionCode',' '),'error','N','N','Y');
	      return ;
	   }
	} 
UsessId = enode.getElementsByTagName("sessionId")[0].textContent;
Osfdcurl = enode.getElementsByTagName("serverUrl")[0].textContent;

//OData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:delete><urn:ids>'+OrderKey+'</urn:ids></urn:delete></soapenv:Body></soapenv:Envelope>'       
OData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:delete><urn:ids>'+OrderKey+'</urn:ids></urn:delete></soapenv:Body></soapenv:Envelope>';
OAction = 'delete';	
processTable4Other();
var enode = OxmlHttp.documentElement;
var eitems = enode.getElementsByTagName("deleteResponse");
if (eitems.length > 0){
   if (getNodeValue2(enode,'message',' ') != 'entity is deleted' && getNodeValue2(enode,'message',' ') != ' ') {
	   showDialog('SFDC Delete Failure','SFDC Error encountered: ' + getNodeValue2(enode,'message',' '),'error','N','N','Y');
       return;
   }
} 
OxmlHttp = fnc_createXMLHttpRequest();
OxmlHttp.onreadystatechange=function(){ 
	if ((OxmlHttp.readyState==4 || OxmlHttp.readyState=="complete") && OxmlHttp.status == 200) {
		if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
			if (window.navigator.userAgent.toLowerCase().indexOf("trident/7.0") > 0){
				rtn = OxmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].textContent;
		    }
			else if (window.navigator.userAgent.toLowerCase().indexOf("trident/6.0") > 0){
				rtn = OxmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].innerText;
		    }
			else if (window.navigator.userAgent.toLowerCase().indexOf("trident/5.0") > 0){
				rtn = OxmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].text;
		    }
			else{
				rtn = OxmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].text;
		    } 
		}
		else {
			rtn = OxmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].textContent;
		}
    if (rtn == "Success") {
    	alert('The selected Order has been deleted. The list of Orders will refresh when you close this message');
        loadOrdersXML(document.forms[0].SFDCOppKey.value); 
    }
    else { 
        alert('The selected Order could not be deleted');
    }
//    loadOrdersXML(document.forms[0].SFDCOppKey.value) 

} // end if 
} // end function
try{
   url = "/aspweb.nsf/DeleteFromSPW?OpenWebService"
   Data ='<?xml version="1.0" encoding="UTF-8" standalone="no"?><SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/" xmlns:apachesoap="http://xml.apache.org/xml-soap" xmlns:impl="urn:DefaultNamespace" xmlns:intf="urn:DefaultNamespace" xmlns:soapenc="http://schemas.xmlsoap.org/soap/encoding/" xmlns:wsdl="http://schemas.xmlsoap.org/wsdl/" xmlns:wsdlsoap="http://schemas.xmlsoap.org/wsdl/soap/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" ><SOAP-ENV:Body><mns:RemoveDocument xmlns:mns="urn:DefaultNamespace" SOAP-ENV:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><Unid xsi:type="xsd:string">'+OUnid+'</Unid></mns:RemoveDocument></SOAP-ENV:Body></SOAP-ENV:Envelope>';
   OxmlHttp.open("POST", url , false);
   OxmlHttp.setRequestHeader("Content-Type", "text/xml");
   OxmlHttp.setRequestHeader("SOAPAction", "RemoveDocument");
   OxmlHttp.send(Data);
   } // end try 
catch (ex){
    alert(ex)
} // end catch
}// end function	

function processTable4() {
	OxmlHttp = new ActiveXObject('MSXML2.XMLHTTP.3.0');
	//OxmlHttp = fnc_createXMLHttpRequest();
    if (OxmlHttp==null)  {
          showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    	}
    OxmlHttp.onreadystatechange=function(){  
    	if ((OxmlHttp.readyState==4 || OxmlHttp.readyState=="complete") && OxmlHttp.status == 200) {
    		} // end if
      } // end function        
try{
      OxmlHttp.open("POST", Osfdcurl , false);
	  OxmlHttp.setRequestHeader("User-Agent","MSIE 6.0");
      OxmlHttp.setRequestHeader("Content-Type", "text/xml; charset=utf-8");
	  OxmlHttp.setRequestHeader("SoapAction",OAction);
	  OxmlHttp.setRequestHeader("Content-Length",OData.length);
	  OxmlHttp.setRequestHeader("Host",Ohost);
      OxmlHttp.send(OData);
    } // end try 
catch (ex){
      document.forms[0].SFDCErrorFound.value = 'Unknown SFDC Error, SFDC Update terminated';
      return;
	}// end catch
} // end function

function processTable4Other() {
		OxmlHttp = new Document();
    	if (OAction == "login"){
    		var resultXML = fnc_DelOrderProcessTable1("AgDelOrderProcessTable", BuildXMLVariables(), OAction, OData)}
    	else {
    		var resultXML = fnc_DelOrderProcessTable2("AgDelOrderProcessTable", BuildXMLVariables(), OAction, OData, UsessId, Osfdcurl, OrderKey )}	    	
		if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
			OxmlHttpParser= new DOMParser();
			OxmlHttp= OxmlHttpParser.parseFromString(resultXML, "text/html");
			return OxmlHttp;
		}
		else {
			document.forms[0].SFDCErrorFound.value = 'Unknown SFDC Error, SFDC Update terminated';
		    return;
		}
}

function getNodeValue2(Onode, tagname, default_val) {
	   var elems = Onode.getElementsByTagName(tagname);
	   //test to see if tags aren't blank and have some value
	   if (elems && elems[0] && elems[0].firstChild && elems[0].firstChild.nodeValue) {
	     return elems[0].firstChild.nodeValue;
	   }
	   return default_val;
}
function sleep(milliseconds) {
	  var start = new Date().getTime();
	  for (var i = 0; i < 1e7; i++) {
	    if ((new Date().getTime() - start) > milliseconds){
	      break;
	    }
	  }
	}
