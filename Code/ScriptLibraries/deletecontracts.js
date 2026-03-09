function DeleteDocuments(Unid,SFDCKey,RecType){
	if (SFDCKey != " ") {
        var rtn = SFDCLoginCall(SFDCKey,RecType);
        if (rtn != "Deleted") {
            alert('A SFDC error was encountered. The selected contract was not deleted.');
            return;
        }     
    }  
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 && navigator.appVersion.toLowerCase().indexOf('trident/5.0') > 0){
		   /* Microsoft Internet Explorer 9 detected in. */
    	var xmlHttp = new ActiveXObject("MSXML2.XMLHTTP");
	}else{
		var xmlHttp = fnc_createXMLHttpRequest();
	}
    xmlHttp.onreadystatechange=function(){ 
    	if ((xmlHttp.readyState==4 || xmlHttp.readyState=="complete") && xmlHttp.status == 200) {
    		if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
    			rtn = xmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].text;
    			if (rtn =="" || rtn ==null || rtn == "null" || rtn == undefined || rtn == "undefined") {
    				rtn = xmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].innerText;}
    			if(rtn =="" || rtn ==null || rtn == "null" || rtn == undefined || rtn == "undefined") {
    				rtn = xmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].textContent;}
    			if(rtn =="" || rtn ==null || rtn == "null" || rtn == undefined || rtn == "undefined") {
    				rtn = "";}
    			rtn = rtn;		
    	    }
    	    else{
    	    	   rtn = xmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].textContent;
                    if (rtn =="" || rtn ==null || rtn == "null" || rtn == undefined || rtn == "undefined") {
                    	rtn = xmlHttp.responseXML.getElementsByTagName("RemoveDocumentReturn")[0].innerText;}
                    if(rtn =="" || rtn ==null || rtn == "null" || rtn == undefined || rtn == "undefined") {
						rtn = "";}
                    rtn = rtn;
    	     }
          if (rtn == "Success") {
                if (SFDCKey == " ") {
                 alert('The selected contract has been deleted. The view will refresh when you close this message')
                }
                else { 
                     alert('The selected contract and all its JCOs have been deleted. All reference to this SPW contract in Salesforce.com has been removed.  The view will refresh when you close this message')
                }
                window.location.reload();
                /*
                if (navigator.userAgent.toLowerCase().indexOf("msie") > -1) {
                	window.location.reload(); //IE
                }else{
                	location.reload(true); //FF
                }
                */
                
          }// end if
      } // end if 
   } // end function
          
    try{
        url = "/aspweb.nsf/DeleteFromSPW?OpenWebService"
        Data ='<?xml version="1.0" encoding="UTF-8" standalone="no"?><SOAP-ENV:Envelope xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/" xmlns:apachesoap="http://xml.apache.org/xml-soap" xmlns:impl="urn:DefaultNamespace" xmlns:intf="urn:DefaultNamespace" xmlns:soapenc="http://schemas.xmlsoap.org/soap/encoding/" xmlns:wsdl="http://schemas.xmlsoap.org/wsdl/" xmlns:wsdlsoap="http://schemas.xmlsoap.org/wsdl/soap/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" ><SOAP-ENV:Body><mns:RemoveDocument xmlns:mns="urn:DefaultNamespace" SOAP-ENV:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><Unid xsi:type="xsd:string">'+Unid+'</Unid></mns:RemoveDocument></SOAP-ENV:Body></SOAP-ENV:Envelope>';
        xmlHttp.open("POST", url , false);
        xmlHttp.setRequestHeader("Content-Type", "text/xml");
	    xmlHttp.setRequestHeader("SOAPAction", "RemoveDocument");
        xmlHttp.send(Data);
       } // end try 
    catch (ex){
	    alert(ex)
      } // end catch
}// end function	  