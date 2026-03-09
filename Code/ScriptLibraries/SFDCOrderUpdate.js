var xmlDoc;
var rtn = '';
var temp;
var root;
var xmlHttp;
var xmlHttpLogin;
var histhttp;
//var usfdcurl = "https://ctl.my.salesforce.com/services/Soap/c/24.0";
//var uhost = "ctl.my.salesforce.com";
var usfdcurl = "https://lumn.my.salesforce.com/services/Soap/c/52.0";
var uhost = "lumn.my.salesforce.com";
var usignonid = "sfdc.interface@centurylink.com.ctl";
var usfdcpswd = "SFDCapi2014DWqAUqTuAIp2RM25ZEHUHJyQ";
//var usfdcpswd = "SFDCapi2014";
var SPWUNID;
var UsessId;
var UTable;
var UAction;
var UData;
var uData2;
var errorsect;
var recordType;
var APIFieldsToNull='';
var APIFieldList='';
var rtn = 'No Errors'
var action;
var UOppCase;
var xml_special_to_escaped_one_map = {    '&': '&amp;',    '"': '&quot;',    '<': '&lt;',    '>': '&gt;'};
var escaped_one_to_xml_special_map = {    '&amp;': '&',    '&quot;': '"',    '&lt;': '<',    '&gt;': '>'};
//var QXGEncoded
 
function ProcessSFDCOrder(){
	debugger
	xmlHttpLogin = ""
		if (document.forms[0].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[0].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWTEST') {
          usfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
          uhost = "test.salesforce.com";
          //usignonid = "sfdc.interface@centurylink.com.ctl.e2e";
        	usignonid = "sfdc.interface@centurylink.com.ctl.itv1";
     }
       
       uData2 = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><login xmlns="urn:enterprise.soap.sforce.com"><username>'+ usignonid +'</username><password>'+ usfdcpswd +'</password></login></soap:Body></soap:Envelope>'
       UAction = 'login';
       if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
    	   SFDCLogin();
       }
       else {
    	   SFDCLoginOther();
       }
       return rtn; 
}

function SFDCLogin() {
		var xmlHttpLogin = new ActiveXObject('MSXML2.XMLHTTP.3.0');
        if (xmlHttpLogin==null)  {
            showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
            return;
        }
        xmlHttpLogin.onreadystatechange=function(){  
           if (xmlHttpLogin.readyState==4 || xmlHttpLogin.readyState=="complete"){
        	 //CreateEditHistory(document.forms[0].SFDCOppKey.value, 'OrderLogin', escape(xmlHttpLogin.responseXML.xml))  
		     var enode = xmlHttpLogin.responseXML.documentElement; 
             var eitems = enode.getElementsByTagName("detail");
             if (eitems.length > 0){
		        if (getNodeValue2(enode,'sf:exceptionCode',' ') != '') {
		             rtn = getNodeValue2(enode,'sf:exceptionMessage','')
                     return;
                }
             }       
		     UsessId = xmlHttpLogin.responseXML.getElementsByTagName("sessionId")[0].text
		     usfdcurl = xmlHttpLogin.responseXML.getElementsByTagName("serverUrl")[0].text
		    
		     // add call to determine SFDC ID key from email address
		     
		 	 UAction = 'query'
		 	 var OriAuthorRole = fnc_getrole("AgGetRole", BuildXMLVariables(), document.forms[0].OriginalAuthor.value)
		 	 if (OriAuthorRole == "CenturyLink") {
		 	 	UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+UAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+UAction+'></soapenv:Body></soapenv:Envelope>'
			 }
			 else if (OriAuthorRole == "BrightSpeed") {
			   	UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+UAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@brightspeed.com%' +"'"+'</urn:queryString></urn:'+UAction+'></soapenv:Body></soapenv:Envelope>'
			 }
			 else {
			   	UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+UAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+UAction+'></soapenv:Body></soapenv:Envelope>'
			 }
		 	 //UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+UAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+UAction+'></soapenv:Body></soapenv:Envelope>'
             processTable2()
 	 	     enode = xmlHttp.responseXML.documentElement 
		     eitems = enode.getElementsByTagName("queryResponse")
		     userid = getNodeValue2(eitems[0],'sf:Id','')    
		     
		     xmlHttp = ""
		     APIFieldsToNull = ""
		     APIFieldList = ""	
	 
		     
		   	 APIFieldList = '<SPW_Submitted_By__c>'+userid+'</SPW_Submitted_By__c>'  
		    	 
		   	 if (document.forms[0].OrderSystemID[document.forms[0].OrderSystemID.selectedIndex].text == ''){
		      	   if (APIFieldsToNull.length > 0){
		      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Order_System_ID__c</urn1:fieldsToNull>'
		      	   }
		      	   else {
		      		   APIFieldsToNull = '<urn1:fieldsToNull>Order_System_ID__c</urn1:fieldsToNull>'  
		      	   }
		         }
		         else {
		      	   if (APIFieldList.length > 0) {
		      	       APIFieldList = APIFieldList + '<Order_System_ID__c>'+document.forms[0].OrderSystemID[document.forms[0].OrderSystemID.selectedIndex].text+'</Order_System_ID__c>'
		      	   }
		      	   else {
		      		  APIFieldList = '<Order_System_ID__c>'+document.forms[0].OrderSystemID[document.forms[0].OrderSystemID.selectedIndex].text+'</Order_System_ID__c>'  
		      	   }
		         }          
		     
             if (document.forms[0].OrderNumber.value == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Order_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Order_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Order_Number__c>'+ document.forms[0].OrderNumber.value +'</Order_Number__c>'
            	   }
            	   else {
            		 APIFieldList = '<Order_Number__c>'+ document.forms[0].OrderNumber.value +'</Order_Number__c>'  
            	   }
               } 
      
             if (document.forms[0].BillingAccount.value == '') {
          	   if (APIFieldsToNull.length > 0){
          		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Billing_Account_Number__c</urn1:fieldsToNull>'
          	   }
          	   else {
          		   APIFieldsToNull = '<urn1:fieldsToNull>Billing_Account_Number__c</urn1:fieldsToNull>'  
          	   }
             } 
             else {
          	   if (APIFieldList.length > 0) {
          	       APIFieldList = APIFieldList + '<Billing_Account_Number__c>'+ document.forms[0].BillingAccount.value +'</Billing_Account_Number__c>'
          	   }
          	   else {
          		 APIFieldList = '<Billing_Account_Number__c>'+ document.forms[0].BillingAccount.value +'</Billing_Account_Number__c>'  
          	   }
             } 

             if (document.forms[0].NIBSWO.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Work_Order_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Work_Order_Number__C</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].NIBSWO.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].NIBSWO.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
            	   }
               }             

               if (document.forms[0].NIBSPO.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_PO_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_PO_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<CPE_PO_Number__c>'+encodeXml(document.forms[0].NIBSPO.value.substring(0,255))+'</CPE_PO_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<CPE_PO_Number__c>'+encodeXml(document.forms[0].NIBSPO.value.substring(0,255))+'</CPE_PO_Number__c>' 
            	   }
               }             

               if (document.forms[0].NIBSWarr.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Warranty_Number__c>'+encodeXml(document.forms[0].NIBSWarr.value.substring(0,255))+'</Warranty_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Warranty_Number__c>'+encodeXml(document.forms[0].NIBSWarr.value.substring(0,255))+'</Warranty_Number__c>'  
            	   }
               }             

               if (document.forms[0].SAPIONumber.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIONumber.value.substring(0,255))+'</SAP_IO_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIONumber.value.substring(0,255))+'</SAP_IO_Number__c>'  
            	   }
               }

//             Order-Info's Network/Voice line 1             
                    
               if (document.forms[0].PONNumber.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].PONNumber.value.substring(0,255))+'</Network_Voice_PON_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].PONNumber.value.substring(0,255))+'</Network_Voice_PON_Number__c>' 
            	   }
               }               
               if (document.forms[0].CIRRAS.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].CIRRAS.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].CIRRAS.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
            	   }
               }               
               if (document.forms[0].CircuitPhone.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].CircuitPhone.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].CircuitPhone.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>' 
            	   }
               } 
               
               if (document.forms[0].DueDate.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date__c>'+document.forms[0].DueDate.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date__c>'+document.forms[0].DueDate.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_1__c>'+document.forms[0].I_ORequired[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_1__c>'+document.forms[0].I_ORequired[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
               } 
          
              
       	if (document.forms[0].TypeService[document.forms[0].TypeService.selectedIndex].text == ''){
     	   if (APIFieldsToNull.length > 0){
     		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'
     	   }
     	   else {
     		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'  
     	   }
        }
        else {
     	   if (APIFieldList.length > 0) {
     	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type__c>'+encodeXml(document.forms[0].TypeService[document.forms[0].TypeService.selectedIndex].text)+'</Network_Voice_Service_Type__c>'
     	   }
     	   else {
     		  APIFieldList = '<Network_Voice_Service_Type__c>'+encodeXml(document.forms[0].TypeService[document.forms[0].TypeService.selectedIndex].text)+'</Network_Voice_Service_Type__c>'  
     	   }
        }           
       	if (document.forms[0].Status[document.forms[0].Status.selectedIndex].text == ''){
      	   if (APIFieldsToNull.length > 0){
      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Request_Status__c</urn1:fieldsToNull>'
      	   }
      	   else {
      		   APIFieldsToNull = '<urn1:fieldsToNull>Request_Status__c</urn1:fieldsToNull>'  
      	   }
         }
         else {
      	   if (APIFieldList.length > 0) {
      	       APIFieldList = APIFieldList + '<Request_Status__c>'+encodeXml(document.forms[0].Status[document.forms[0].Status.selectedIndex].text)+'</Request_Status__c>'
      	   }
      	   else {
      		  APIFieldList = '<Request_Status__c>'+encodeXml(document.forms[0].Status[document.forms[0].Status.selectedIndex].text)+'</Request_Status__c>'  
      	   }
         }        
       	if (document.forms[0].OrderRemarks.value == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Remarks__c>'+ encodeXml(document.forms[0].OrderRemarks.value) +'</Remarks__c>'
       	   }
       	   else {
       		APIFieldList = '<Remarks__c>'+ encodeXml(document.forms[0].OrderRemarks.value) +'</Remarks__c>' 
       	   }
          } 
         APIFieldList.replace(/[\x00-\x1F\x7F-\x9F]/g, ""); 
         UTable = 'Orders__c'
         UOppCase = 'Opportunity__c'
         if (document.forms[0].isnew.value != '1'){	 
             UAction = 'update'
             UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Orders__c"><urn1:Id>'+document.forms[0].SFDCOrderID.value+'</urn1:Id>'+APIFieldsToNull+APIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
             processTable2()
             CreateEditHistory(document.forms[0].SFDCOppKey.value, 'OrderUpdate', escape(xmlHttp.responseXML.xml)) 
             var enode = xmlHttp.responseXML.documentElement; 
             var eitems = enode.getElementsByTagName("errors");
             if (eitems.length > 0){
		        if (getNodeValue2(enode,'message','') != '') {
		            rtn = getNodeValue2(enode,'fields','')+" - "+getNodeValue2(enode,'statusCode','')	  
		            return;
                } // end if
             } // end if
             var eitems = enode.getElementsByTagName("faultstring");
             if (eitems.length > 0){
		        if (getNodeValue2(enode,'faultstring','') != '') {
		            rtn = getNodeValue2(enode,'faultstring','')	  
		            return;
                } // end if
             } // end if
          } // end if
          else {
              UAction = 'create'
           	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+UOppCase+'>'+document.forms[0].SFDCOppKey.value+'</urn1:'+UOppCase+'><RecordTypeId>012F0000000yFwN</RecordTypeId>'+APIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
              processTable2()
              CreateEditHistory(document.forms[0].SFDCOppKey.value, 'OrderCreate', escape(xmlHttp.responseXML.xml)) 
              var enode = xmlHttp.responseXML.documentElement; 
              var eitems = enode.getElementsByTagName("errors");
              if (eitems.length > 0){
		          if (getNodeValue2(enode,'message','') != '') {
		              rtn = getNodeValue2(enode,'fields','')+" - "+getNodeValue2(enode,'statusCode','')
		              return;
                  } // end if
              } // end if
              var eitems = enode.getElementsByTagName("faultstring");
              if (eitems.length > 0){
		          if (getNodeValue2(enode,'faultstring','') != '') {
		              rtn = getNodeValue2(enode,'faultstring','')
		              return;
                  } // end if
              } // end if
              var items = enode.getElementsByTagName("createResponse");
              document.forms[0].SFDCOrderID.value = getNodeValue2(items[0],'id','')
          } // end else
       } // end if 
       } // end function
        
    try{
          xmlHttpLogin.open("POST", usfdcurl , false);
		  xmlHttpLogin.setRequestHeader("User-Agent","MSIE 6.0");
          xmlHttpLogin.setRequestHeader("Content-Type", "text/xml; charset=utf-8");
		  xmlHttpLogin.setRequestHeader("SoapAction","login");
		  xmlHttpLogin.setRequestHeader("Content-Length",uData2.length);
		  xmlHttpLogin.setRequestHeader("Host",uhost);
	      xmlHttpLogin.send(uData2);
        } // end try 
    catch (ex){
    	// CreateEditHistory(document.forms[0].SFDCOppKey.value, 'OrderCallFailed', escape(xmlHttp.responseXML.xml)+"-----"+ ex.description+"-----"+ex.message+"-----"+ex.number) 
		 rtn = 'Error.  Failed to connect to Salesforce.com. Contact your SFDC admin'
         return;

    } // end catch
} // end function


function SFDCLoginOther() {
	xmlHttpLogin = new Document();
    if (xmlHttpLogin==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
    var resultXML = fnc_SFDCOrderUpdate("AgSFDCOrderUpdate", BuildXMLVariables(), UAction, uData2)
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlHttpLoginParser = new DOMParser();
		xmlHttpLogin = xmlHttpLoginParser.parseFromString(resultXML, "text/html");
	}
	else {
		rtn = 'Error.  Failed to connect to Salesforce.com. Contact your SFDC admin'
	    return;
	}    
	     var enode = xmlHttpLogin.documentElement; 
         var eitems = enode.getElementsByTagName("detail");
         if (eitems.length > 0){
	        if (getNodeValue2(enode,'sf:exceptionCode',' ') != '') {
	             rtn = getNodeValue2(enode,'sf:exceptionMessage','')
                 return;
            }
         }  
         UsessId = enode.getElementsByTagName("sessionId")[0].textContent;
         usfdcurl = enode.getElementsByTagName("serverUrl")[0].textContent;

	 	 UAction = 'query'
	 	 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:'+UAction+'><urn:queryString>select id from user where username like ' +"'"+ document.forms[0].OriginalAuthor.value + '@centurylink.com%' +"'"+'</urn:queryString></urn:'+UAction+'></soapenv:Body></soapenv:Envelope>'
         processTable2Other()
	 	 enode = xmlHttp.documentElement 
	     eitems = enode.getElementsByTagName("queryResponse")
	     userid = getNodeValue2(eitems[0],'sf:Id','')
	     
	     xmlHttp = ""
	     APIFieldsToNull = ""
	     APIFieldList = ""	
 	     
	   	 APIFieldList = '<SPW_Submitted_By__c>'+userid+'</SPW_Submitted_By__c>'  
	    	 
	   	 if (document.forms[0].OrderSystemID[document.forms[0].OrderSystemID.selectedIndex].text == ''){
	      	   if (APIFieldsToNull.length > 0){
	      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Order_System_ID__c</urn1:fieldsToNull>'
	      	   }
	      	   else {
	      		   APIFieldsToNull = '<urn1:fieldsToNull>Order_System_ID__c</urn1:fieldsToNull>'  
	      	   }
	         }
	         else {
	      	   if (APIFieldList.length > 0) {
	      	       APIFieldList = APIFieldList + '<Order_System_ID__c>'+document.forms[0].OrderSystemID[document.forms[0].OrderSystemID.selectedIndex].text+'</Order_System_ID__c>'
	      	   }
	      	   else {
	      		  APIFieldList = '<Order_System_ID__c>'+document.forms[0].OrderSystemID[document.forms[0].OrderSystemID.selectedIndex].text+'</Order_System_ID__c>'  
	      	   }
	         }          
	     
         if (document.forms[0].OrderNumber.value == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Order_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Order_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Order_Number__c>'+ document.forms[0].OrderNumber.value +'</Order_Number__c>'
        	   }
        	   else {
        		 APIFieldList = '<Order_Number__c>'+ document.forms[0].OrderNumber.value +'</Order_Number__c>'  
        	   }
           } 
  
         if (document.forms[0].BillingAccount.value == '') {
      	   if (APIFieldsToNull.length > 0){
      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Billing_Account_Number__c</urn1:fieldsToNull>'
      	   }
      	   else {
      		   APIFieldsToNull = '<urn1:fieldsToNull>Billing_Account_Number__c</urn1:fieldsToNull>'  
      	   }
         } 
         else {
      	   if (APIFieldList.length > 0) {
      	       APIFieldList = APIFieldList + '<Billing_Account_Number__c>'+ document.forms[0].BillingAccount.value +'</Billing_Account_Number__c>'
      	   }
      	   else {
      		 APIFieldList = '<Billing_Account_Number__c>'+ document.forms[0].BillingAccount.value +'</Billing_Account_Number__c>'  
      	   }
         } 

         if (document.forms[0].NIBSWO.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Work_Order_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Work_Order_Number__C</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].NIBSWO.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].NIBSWO.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
        	   }
           }             

           if (document.forms[0].NIBSPO.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_PO_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_PO_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<CPE_PO_Number__c>'+encodeXml(document.forms[0].NIBSPO.value.substring(0,255))+'</CPE_PO_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<CPE_PO_Number__c>'+encodeXml(document.forms[0].NIBSPO.value.substring(0,255))+'</CPE_PO_Number__c>' 
        	   }
           }             

           if (document.forms[0].NIBSWarr.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Warranty_Number__c>'+encodeXml(document.forms[0].NIBSWarr.value.substring(0,255))+'</Warranty_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Warranty_Number__c>'+encodeXml(document.forms[0].NIBSWarr.value.substring(0,255))+'</Warranty_Number__c>'  
        	   }
           }             

           if (document.forms[0].SAPIONumber.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIONumber.value.substring(0,255))+'</SAP_IO_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIONumber.value.substring(0,255))+'</SAP_IO_Number__c>'  
        	   }
           }

//         Order-Info's Network/Voice line 1             
                
           if (document.forms[0].PONNumber.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].PONNumber.value.substring(0,255))+'</Network_Voice_PON_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].PONNumber.value.substring(0,255))+'</Network_Voice_PON_Number__c>' 
        	   }
           }               
           if (document.forms[0].CIRRAS.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].CIRRAS.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].CIRRAS.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
        	   }
           }               
           if (document.forms[0].CircuitPhone.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].CircuitPhone.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].CircuitPhone.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>' 
        	   }
           } 
           
           if (document.forms[0].DueDate.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date__c>'+document.forms[0].DueDate.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date__c>'+document.forms[0].DueDate.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_1__c>'+document.forms[0].I_ORequired[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_1__c>'+document.forms[0].I_ORequired[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
           } 
      
          
   	if (document.forms[0].TypeService[document.forms[0].TypeService.selectedIndex].text == ''){
 	   if (APIFieldsToNull.length > 0){
 		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'
 	   }
 	   else {
 		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'  
 	   }
    }
    else {
 	   if (APIFieldList.length > 0) {
 	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type__c>'+encodeXml(document.forms[0].TypeService[document.forms[0].TypeService.selectedIndex].text)+'</Network_Voice_Service_Type__c>'
 	   }
 	   else {
 		  APIFieldList = '<Network_Voice_Service_Type__c>'+encodeXml(document.forms[0].TypeService[document.forms[0].TypeService.selectedIndex].text)+'</Network_Voice_Service_Type__c>'  
 	   }
    }           
   	if (document.forms[0].Status[document.forms[0].Status.selectedIndex].text == ''){
  	   if (APIFieldsToNull.length > 0){
  		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Request_Status__c</urn1:fieldsToNull>'
  	   }
  	   else {
  		   APIFieldsToNull = '<urn1:fieldsToNull>Request_Status__c</urn1:fieldsToNull>'  
  	   }
     }
     else {
  	   if (APIFieldList.length > 0) {
  	       APIFieldList = APIFieldList + '<Request_Status__c>'+encodeXml(document.forms[0].Status[document.forms[0].Status.selectedIndex].text)+'</Request_Status__c>'
  	   }
  	   else {
  		  APIFieldList = '<Request_Status__c>'+encodeXml(document.forms[0].Status[document.forms[0].Status.selectedIndex].text)+'</Request_Status__c>'  
  	   }
     }        
   	if (document.forms[0].OrderRemarks.value == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Remarks__c>'+ encodeXml(document.forms[0].OrderRemarks.value) +'</Remarks__c>'
   	   }
   	   else {
   		APIFieldList = '<Remarks__c>'+ encodeXml(document.forms[0].OrderRemarks.value) +'</Remarks__c>' 
   	   }
      } 
     APIFieldList.replace(/[\x00-\x1F\x7F-\x9F]/g, "");  
     UTable = 'Orders__c'
     UOppCase = 'Opportunity__c'
     if (document.forms[0].isnew.value != '1'){	 
         UAction = 'update'
         UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Orders__c"><urn1:Id>'+document.forms[0].SFDCOrderID.value+'</urn1:Id>'+APIFieldsToNull+APIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
         processTable2Other()
         CreateEditHistoryOther(document.forms[0].SFDCOppKey.value, 'OrderUpdate', escape(histhttp)) 
         var enode = xmlHttp.documentElement; 
         var eitems = enode.getElementsByTagName("errors");
         if (eitems.length > 0){
	        if (getNodeValue2(enode,'message','') != '') {
	        	rtn = getNodeValue2(enode,'fields','')+" - "+getNodeValue2(enode,'statusCode','')	  
	        	return;
            } // end if
         } // end if
         var eitems = enode.getElementsByTagName("faultstring");
         if (eitems.length > 0){
	        if (getNodeValue2(enode,'faultstring','') != '') {
	            rtn = getNodeValue2(enode,'faultstring','')	  
	            return;
            } // end if
         } // end if
      } // end if
      else {
          UAction = 'create'
       	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+UOppCase+'>'+document.forms[0].SFDCOppKey.value+'</urn1:'+UOppCase+'><RecordTypeId>012F0000000yFwN</RecordTypeId>'+APIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
          processTable2Other()
          CreateEditHistoryOther(document.forms[0].SFDCOppKey.value, 'OrderCreate', escape(histhttp)) 
          var enode = xmlHttp.documentElement; 
          var eitems = enode.getElementsByTagName("errors");
          if (eitems.length > 0){
	          if (getNodeValue2(enode,'message','') != '') {
	              rtn = getNodeValue2(enode,'fields','')+" - "+getNodeValue2(enode,'statusCode','')
	              return;
              } // end if
          } // end if
          var eitems = enode.getElementsByTagName("faultstring");
          if (eitems.length > 0){
	          if (getNodeValue2(enode,'faultstring','') != '') {
	              rtn = getNodeValue2(enode,'faultstring','')
	              return;
              } // end if
          } // end if
          var items = enode.getElementsByTagName("createResponse");
          document.forms[0].SFDCOrderID.value = getNodeValue2(items[0],'id','')
      } // end else
} // end function

function processTable2() {
		xmlHttp = new ActiveXObject('MSXML2.XMLHTTP.3.0');
        if (xmlHttp==null)  {
            showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
            return;
        }
        xmlHttp.onreadystatechange=function(){  
           if (xmlHttp.readyState==4 || xmlHttp.readyState=="complete"){
             // alert(xmlHttp.responseXML.xml)
           } // end if
          } // end function        
    try{
          xmlHttp.open("POST", usfdcurl , false);
		  xmlHttp.setRequestHeader("User-Agent","MSIE 6.0");
          xmlHttp.setRequestHeader("Content-Type", "text/xml; charset=utf-8");
		  xmlHttp.setRequestHeader("SoapAction",UAction);
		  xmlHttp.setRequestHeader("Content-Length",UData.length);
		  xmlHttp.setRequestHeader("Host",uhost);
          xmlHttp.send(UData);
        } // end try 
    catch (ex){
          document.forms[0].SFDCErrorFound.value = 'Unknown SFDC Error, SFDC Update terminated'
          return;
    } // end catch
} // end function

function processTable2Other() {
	xmlHttp = new Document();
	histhttp = fnc_createXMLHttpRequest();
	if (xmlHttp==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
	if (UAction == 'query'){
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
		var resultXML = fnc_SOAProcessTable1("AgSFDCOrderUpdate", BuildXMLVariables(), UAction, UData, UsessId, usfdcurl, OriAuthor)
	}
	else if (UAction == 'update'){
		var SFDCOrderID = document.forms[0].SFDCOrderID.value;
		var resultXML = fnc_SOAProcessTable2("AgSFDCOrderUpdate", BuildXMLVariables(), UAction, UData, UsessId, usfdcurl, APIFieldsToNull, APIFieldList, SFDCOrderID)
	}
	else if (UAction == 'create'){
		var SFDCOppKey = document.forms[0].SFDCOppKey.value;
		var resultXML = fnc_SOAProcessTable3("AgSFDCOrderUpdate", BuildXMLVariables(), UAction, UData, UsessId, usfdcurl, UOppCase, SFDCOppKey, APIFieldList)
	}
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlHttpParser= new DOMParser();
		xmlHttp= xmlHttpParser.parseFromString(resultXML, "text/html");
		histhttp = resultXML;
		return xmlHttp;
	}
	else {
		document.forms[0].SFDCErrorFound.value = 'Unknown SFDC Error, SFDC Update terminated'
	    return;
	}
}

function fnc_SFDCOrderUpdate(strAgentName, strXMLvariables, strRequestAction, strRequestData) 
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
	
} //fnc_SFDCOrderUpdate

function fnc_SOAProcessTable1(strAgentName, strXMLvariables, strRequestAction, strData, strUsessId, strusfdcurl, strOriAuthor) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strOriAuthor="+strOriAuthor;
	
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
	
} //fnc_SOAProcessTable1

function fnc_SOAProcessTable2(strAgentName, strXMLvariables, strRequestAction, strData, strUsessId, strusfdcurl, strAPIFieldsToNull, strAPIFieldList, strSFDCOrderID) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strAPIFieldsToNull="+strAPIFieldsToNull+"&strAPIFieldList="+strAPIFieldList+"&strSFDCOrderID="+strSFDCOrderID;
	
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
	
} //fnc_SOAProcessTable2

function fnc_SOAProcessTable3(strAgentName, strXMLvariables, strRequestAction, strData, strUsessId, strusfdcurl, strUOppCase, strSFDCOppKey, strAPIFieldList) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strUOppCase="+strUOppCase+"&strSFDCOppKey="+strSFDCOppKey+"&strAPIFieldList="+strAPIFieldList;
	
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
	
} //fnc_SOAProcessTable3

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

function getNodeValue2(node, tagname, default_val) {
   var elems = node.getElementsByTagName(tagname);
   //test to see if tags aren't blank and have some value
   if (elems && elems[0] && elems[0].firstChild && elems[0].firstChild.nodeValue) {
     return elems[0].firstChild.nodeValue;
   }
   return default_val;
}
function encodeXml(string) {    
return string.replace(/([\&"<>])/g, function(str, item) {return xml_special_to_escaped_one_map[item];    });};

function decodeXml(string) {    
return string.replace(/(&quot;|&lt;|&gt;|&amp;)/g, function(str, item) {return escaped_one_to_xml_special_map[item];    });}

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
	if (UAction == 'update'){
		XMLCallType = "OrderUpdate";
	}
	else if (UAction == 'create'){
		XMLCallType = "OrderCreate";
	}
	XMLReturned = escape(histhttp);
	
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
		var XMLResponseTextVal = xmlDoc.getElementById("XMLResponseText").innerHTML;

		objHTTP = null;

		if (XMLResponseTextVal != "" && XMLResponseTextVal != null && XMLResponseTextVal != "undefined" && XMLResponseTextVal != "Error" && XMLResponseTextVal != undefined && XMLResponseTextVal != "null"){
			 return XMLResponseTextVal;
		}else{
			return "";
		}
		
	} //fnc_EditHistory
