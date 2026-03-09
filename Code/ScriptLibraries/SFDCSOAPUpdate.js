var xmlDoc;
var rtn = '';
var temp;
var root;
var xmlHttp;
var histhttp;
var histhttplogin;
//var usfdcurl = "https://ctl.my.salesforce.com/services/Soap/c/24.0";
//var uhost = "ctl.my.salesforce.com";
var usfdcurl = "https://lumn.my.salesforce.com/services/Soap/c/52.0";
var uhost = "lumn.my.salesforce.com";
var usignonid = "sfdc.interface@centurylink.com.ctl";
var usfdcpswd = "SFDCapi2014DWqAUqTuAIp2RM25ZEHUHJyQ";
var SPWUNID;
var UsessId;
var UTable;
var UAction;
var UData;
var errorsect;
var DeleteSPW;
var recordType;
var APIFieldsToNull='';
var APIFieldList='';
var rtn = 'No Errors'
var action;
var xml_special_to_escaped_one_map = {    '&': '&amp;',    '"': '&quot;',    '<': '&lt;',    '>': '&gt;'};
var escaped_one_to_xml_special_map = {    '&amp;': '&',    '&quot;': '"',    '&lt;': '<',    '&gt;': '>'};
var ptloop;
//var QXGEncoded 
  
function SFDCLoginCall(SFDCID, recType){
       debugger 
	   //QXGEncoded = Base64.encode(document.forms[0].QXG.value)
       recordType = recType
       DeleteSPW = SFDCID
     if (DeleteSPW != " ") {   
       if (document.forms[2].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[2].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[2].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[2].Server_Name.value.toUpperCase() == 'SPWTEST') {
           usfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
           uhost = "test.salesforce.com";
         //  usignonid = "sfdc.interface@centurylink.com.ctl.e2e";
           usignonid = "sfdc.interface@centurylink.com.ctl.itv1";
       }
     }
     else {
    	 if (document.forms[0].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[0].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWTEST') {
             usfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
             uhost = "test.salesforce.com";
           //  usignonid = "sfdc.interface@centurylink.com.ctl.e2e";
             usignonid = "sfdc.interface@centurylink.com.ctl.itv1";
         }
     }
       ptloop = 'ptloopall';
       uData2 = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><login xmlns="urn:enterprise.soap.sforce.com"><username>'+ usignonid +'</username><password>'+ usfdcpswd +'</password></login></soap:Body></soap:Envelope>'
       uAction = 'login';
       if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0)
       {
    	   SFDCLogin()
       }
       else 
    	{
    	   SFDCLoginOther()
    	}
       return rtn 
}

function SFDCLogin() {
    debugger
	var xmlHttpLogin = new ActiveXObject('MSXML2.XMLHTTP.3.0');
    if (xmlHttpLogin==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
    xmlHttpLogin.onreadystatechange=function(){  
       if (xmlHttpLogin.readyState==4 || xmlHttpLogin.readyState=="complete"){
	     var enode = xmlHttpLogin.responseXML.documentElement; 
         var eitems = enode.getElementsByTagName("detail");
         if (eitems.length > 0){
	        if (getNodeValue2(enode,'sf:exceptionCode',' ') != '') {
	        	 CreateUpdateHistory(document.forms[0].SFDCOppKey.value, 'UpdateLogin', escape(xmlHttpLogin.responseXML.xml))
	             document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'sf:exceptionMessage','') 
	             document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'sf:exceptionCode','')
	             document.forms[0].errorsect.value = "SFDC Login"
	             rtn = document.forms[0].SOAPErrorMessage.value
                 return;
            }
         }       
	     UsessId = xmlHttpLogin.responseXML.getElementsByTagName("sessionId")[0].text
	     usfdcurl = xmlHttpLogin.responseXML.getElementsByTagName("serverUrl")[0].text
	     if (DeleteSPW != " ") {
	     // Remove ASPWeb__c from Opportunity Table
	         if (recordType != "C") {
                 UTable = 'Opportunity'}
             else {
                 UTable = 'Case'}   
	         
             UAction = 'update'
        
             UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:'+UTable+'"><urn1:Id>'+DeleteSPW+'</urn1:Id><ASPWeb__c>'+' '+'</ASPWeb__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
             processTable2()
             CreateUpdateHistory(DeleteSPW, 'Delete', escape(xmlHttp.responseXML.xml))
             var enode = xmlHttp.responseXML.documentElement; 
             var eitems = enode.getElementsByTagName("errors");
             if (eitems.length > 0){
	             if (getNodeValue2(enode,'message','') != '') {
	            	 showDialog('Warning',getNodeValue2(enode,'message',''),'warning','N','N','Y')
	                 rtn = 'Not Deleted';
	                 return 
                 } // end if
             }    
             else {
                rtn = 'Deleted'
                return 
             }// end if    
             
         } // end if
	     
         // Update Opportunity Table
	     document.forms[0].SOAPErrorMessage.value = ''
	     SPWOppKey()
         if (document.forms[0].SFDCTypeKey.value != "C") {
             UTable = 'Opportunity'
             UAction = 'update'
             UOppCase = 'Opportunity__c'  // this field is used later when updating the Order Information Record Object
//        	 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Opportunity"><urn1:Id>'+document.forms[0].SFDCOppKey.value+'</urn1:Id><ASPWeb__c>'+SPWUNID+'</ASPWeb__c><Custom_Contract_Number__c>'+document.forms[0].ASPContract.value+'</Custom_Contract_Number__c><LiveLink_URL__c>'+document.forms[0].LiveLinkURL.value+'</LiveLink_URL__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
             if (document.forms[0].SecCompany.value == 'LUMEN' || document.forms[0].SecCompany.value == "") {
            	 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Opportunity"><urn1:Id>'+document.forms[0].SFDCOppKey.value+'</urn1:Id><ASPWeb__c>'+SPWUNID+'</ASPWeb__c><LiveLink_URL__c>'+ document.forms[0].LiveLinkURL.value +'</LiveLink_URL__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
             }
             else if (document.forms[0].SecCompany.value == 'BRIGHTSPEED'){
            	 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Opportunity"><urn1:Id>'+document.forms[0].SFDCOppKey.value+'</urn1:Id><ASPWeb__c>'+SPWUNID+'</ASPWeb__c><LiveLink_URL__c>'+ document.forms[0].LiveLinkURL_BS.value +'</LiveLink_URL__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
             }
             processTable2()
             CreateUpdateHistory(document.forms[0].SFDCOppKey.value, 'UpdateOpportunity', escape(xmlHttp.responseXML.xml))
             var enode = xmlHttp.responseXML.documentElement; 
             var eitems = enode.getElementsByTagName("errors");
             if (eitems.length > 0){
	             if (getNodeValue2(enode,'message','') != '') {
	            	 document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
	                 document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
	                 document.forms[0].errorsect.value = "SFDC Opportunity Update"
	                 rtn = getNodeValue2(enode,'message','')
	                 return;
                 } // end if
             } // end if
         } // end if
         
        // Update Case Table
         if (document.forms[0].SFDCTypeKey.value == "C") {
             UTable = 'Case'
             UAction = 'update'
             UOppCase = 'Account_Case__c'
            // var billing = document.forms[0].SkillSet8.checked 
            // var aspWeb = document.forms[0].UNID.value;
             var aspWeb = SPWUNID
             var status;
             switch(document.forms[0].Status.value){
                    case "Approved": 
                      status = "In Review"                             
                      break
                    case "Returned to Sales": 
                      status = "Need More Info from User"                             
                      break
                    case "On Hold": 
                      status = "On Hold"                             
                      break
                    case "Completed": 
                      status = "Closed"                             
                      break    
             }

             var CPE =  document.forms[0].SkillSet1.checked
             var voice =  document.forms[0].SkillSet2.checked 
             var network =  document.forms[0].SkillSet3.checked 
             var LD =  document.forms[0].SkillSet5.checked 
             var HSI =  document.forms[0].SkillSet6.checked 
             var ECI =  document.forms[0].SkillSet7.checked 
             var winBack = document.forms[0].SkillSet4.checked 
             var centrex = document.forms[0].SkillSet9.checked
             
             
             UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Case"><urn1:Id>'+document.forms[0].SFDCOppKey.value+'</urn1:Id><ASPWeb__c>'+aspWeb+'</ASPWeb__c><Status>'+status+'</Status><Centrex__c>'+centrex+'</Centrex__c><CPE__c>'+CPE+'</CPE__c><Voice__c>'+voice+'</Voice__c><Network__c>'+network+'</Network__c><Long_Distance__c>'+LD+'</Long_Distance__c><HSI__c>'+HSI+'</HSI__c><ECI__c>'+ECI+'</ECI__c><Winback__c>'+winBack+'</Winback__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
             processTable2()
             CreateUpdateHistory(document.forms[0].SFDCOppKey.value, 'Update Case', escape(xmlHttp.responseXML.xml))
             var enode = xmlHttp.responseXML.documentElement; 
             var eitems = enode.getElementsByTagName("errors");
             if (eitems.length > 0){
	             if (getNodeValue2(enode,'message','') != '') {
	            	 document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
	                 document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
	                 document.forms[0].errorsect.value = "SFDC Case Update"
	                 rtn = getNodeValue2(enode,'message','')	 
	                 return;
                 } // end if
             } // end if
         } // end if             
       //  Create/Update Order Information Record
         var myDate=new Date();
         myDate.setFullYear(2013,04,07); // subtract 1 from month.  Jan = 0
         var docDate = new Date(document.forms[0].Date_Created.value)
         if (docDate.getTime() >= myDate.getTime() && document.forms[0].SFDCTypeKey.value == "O") {
             return
         }    
//       xBilling_Account_Number__c = document.forms[0].BillingAccount.value.substring(0,255)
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
      	       APIFieldList = APIFieldList + '<Billing_Account_Number__c>'+ encodeXml(document.forms[0].BillingAccount.value) +'</Billing_Account_Number__c>'
      	   }
      	   else {
      		 APIFieldList = '<Billing_Account_Number__c>'+ encodeXml(document.forms[0].BillingAccount.value) +'</Billing_Account_Number__c>'  
      	   }
         } 
//       xSPW_Status__c = document.forms[0].Status.value           
         if (document.forms[0].Status.value == '') {
      	   if (APIFieldsToNull.length > 0){
      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>SPW_Status__c</urn1:fieldsToNull>'
      	   }
      	   else {
      		   APIFieldsToNull = '<urn1:fieldsToNull>SPW_Status__c</urn1:fieldsToNull>'  
      	   }
         } 
         else {
      	   if (APIFieldList.length > 0) {          		   
      	       APIFieldList = APIFieldList + '<SPW_Status__c>'+document.forms[0].Status.value+'</SPW_Status__c>'
      	   }
      	   else {
      		 APIFieldList = '<SPW_Status__c>'+document.forms[0].Status.value+'</SPW_Status__c>'
      	   }
         }           
//       xBan_ID__c = document.forms[0].BanID.value.substring(0,15)
         if (document.forms[0].BanID.value == '') {
      	   if (APIFieldsToNull.length > 0){
      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Ban_ID__c</urn1:fieldsToNull>'
      	   }
      	   else {
      		   APIFieldsToNull = '<urn1:fieldsToNull>Ban_ID__c</urn1:fieldsToNull>'  
      	   }
         } 
         else {
      	   if (APIFieldList.length > 0) {
      	       APIFieldList = APIFieldList + '<Ban_ID__c>'+document.forms[0].BanID.value.substring(0,15)+'</Ban_ID__c>'
      	   }
      	   else {
      		 APIFieldList = '<Ban_ID__c>'+document.forms[0].BanID.value.substring(0,15)+'</Ban_ID__c>' 
      	   }
         }
//       xCRB_Account__c = document.forms[0].CRBAccount.value.substring(0,15)
         if (document.forms[0].CRBAccount.value.substring(0,15) == '') {
      	   if (APIFieldsToNull.length > 0){
      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CRB_Account__c</urn1:fieldsToNull>'
      	   }
      	   else {
      		   APIFieldsToNull = '<urn1:fieldsToNull>CRB_Account__c</urn1:fieldsToNull>'  
      	   }
         } 
         else {
      	   if (APIFieldList.length > 0) {
      	       APIFieldList = APIFieldList +'<CRB_Account__c>'+encodeXml(document.forms[0].CRBAccount.value.substring(0,15))+'</CRB_Account__c>'
      	   }
      	   else {
      		 APIFieldList = '<CRB_Account__c>'+encodeXml(document.forms[0].CRBAccount.value.substring(0,15))+'</CRB_Account__c>' 
      	   }
         }
//       xNIBS_Master_ID__c = document.forms[0].NIBSAccount.value.substring(0,15)
         if (document.forms[0].NIBSAccount.value.substring(0,15) == '') {
      	   if (APIFieldsToNull.length > 0){
      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>NIBS_Master_ID__c</urn1:fieldsToNull>'
      	   }
      	   else {
      		   APIFieldsToNull = '<urn1:fieldsToNull>NIBS_Master_ID__c</urn1:fieldsToNull>'  
      	   }
         } 
         else {
      	   if (APIFieldList.length > 0) {
      	       APIFieldList = APIFieldList + '<NIBS_Master_ID__c>'+encodeXml(document.forms[0].NIBSAccount.value.substring(0,15))+'</NIBS_Master_ID__c>'
      	   }
      	   else {
      		 APIFieldList = '<NIBS_Master_ID__c>'+encodeXml(document.forms[0].NIBSAccount.value.substring(0,15))+'</NIBS_Master_ID__c>'
      	   }
         }
//       xContract_Number__c = document.forms[0].ASPContract.value
    	   if (APIFieldList.length > 0) {
      	       APIFieldList = APIFieldList + '<Contract_Number__c>'+document.forms[0].ASPContract.value+'</Contract_Number__c>'
      	   }
    	   else
    		   {
    		   APIFieldList = '<Contract_Number__c>'+document.forms[0].ASPContract.value+'</Contract_Number__c>'
    		   }
//         xCPE_Job_Number__c = document.forms[0].JobMacDrop.value.substring(0,255)
           if (document.forms[0].JobMacDrop.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Job_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Job_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<CPE_Job_Number__c>'+encodeXml(document.forms[0].JobMacDrop.value.substring(0,255))+'</CPE_Job_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<CPE_Job_Number__c>'+encodeXml(document.forms[0].JobMacDrop.value.substring(0,255))+'</CPE_Job_Number__c>'  
        	   }
           }            
//         xCPE_Work_Order_Number__c = document.forms[0].WorkOrder.value.substring(0,255)
           if (document.forms[0].WorkOrder.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Work_Order_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Work_Order_Number__C</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].WorkOrder.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].WorkOrder.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
        	   }
           }             
//         xCPE_PO_Number__c = document.forms[0].NIBSPO.value.substring(0,255)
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
//         xWarranty_Number__c = document.forms[0].Warranty.value.substring(0,255)
           if (document.forms[0].Warranty.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Warranty_Number__c>'+encodeXml(document.forms[0].Warranty.value.substring(0,255))+'</Warranty_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Warranty_Number__c>'+encodeXml(document.forms[0].Warranty.value.substring(0,255))+'</Warranty_Number__c>'  
        	   }
           }             
//         xCPE_Quote__c = document.forms[0].CPEDQuote.value.substring(0,255)
           if (document.forms[0].CPEDQuote.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Quote__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Quote__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<CPE_Quote__c>'+encodeXml(document.forms[0].CPEDQuote.value.substring(0,255))+'</CPE_Quote__c>'
        	   }
        	   else {
        		   APIFieldList = '<CPE_Quote__c>'+encodeXml(document.forms[0].CPEDQuote.value.substring(0,255))+'</CPE_Quote__c>' 
        	   }
           }
//         xSAP_IO_Number__c = document.forms[0].SAPIO.value.substring(0,255)
           if (document.forms[0].SAPIO.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIO.value.substring(0,255))+'</SAP_IO_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIO.value.substring(0,255))+'</SAP_IO_Number__c>'  
        	   }
           }
//         xMaintenance_Quote_Number__c = document.forms[0].CenturionDQuote.value.substring(0,255)
           if (document.forms[0].CenturionDQuote.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Maintenance_Quote_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Maintenance_Quote_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Maintenance_Quote_Number__c>'+encodeXml(document.forms[0].CenturionDQuote.value.substring(0,15))+'</Maintenance_Quote_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Maintenance_Quote_Number__c>'+encodeXml(document.forms[0].CenturionDQuote.value.substring(0,15))+'</Maintenance_Quote_Number__c>'
        	   }
           }             
//         xMaintenance_Service_Contract_Number__c = document.forms[0].WarrantyNbr.value.substring(0,255)
           if (document.forms[0].WarrantyNbr.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Maintenance_Service_Contract_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Maintenance_Service_Contract_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Maintenance_Service_Contract_Number__c>'+encodeXml(document.forms[0].WarrantyNbr.value.substring(0,15))+'</Maintenance_Service_Contract_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Maintenance_Service_Contract_Number__c>'+encodeXml(document.forms[0].WarrantyNbr.value.substring(0,15))+'</Maintenance_Service_Contract_Number__c>'
        	   }
           }
//         xLD_Account_Number__c = document.forms[0].LDAccountNbr.value.substring(0,255)
           if (document.forms[0].LDAccountNbr.value.substring(0,255) == '') {
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>LD_Account_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>LD_Account_Number__c</urn1:fieldsToNull>'  
        	   }
           } 
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<LD_Account_Number__c>'+encodeXml(document.forms[0].LDAccountNbr.value.substring(0,15))+'</LD_Account_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<LD_Account_Number__c>'+encodeXml(document.forms[0].LDAccountNbr.value.substring(0,15))+'</LD_Account_Number__c>'
        	   }
           }
//         Order-Info's Network/Voice line 1             
           if (document.forms[0].NVQuote_1.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number__c>'+encodeXml(document.forms[0].NVQuote_1.value.substring(0,255))+'</Network_Voice_Quote_Number__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number__c>'+encodeXml(document.forms[0].NVQuote_1.value.substring(0,255))+'</Network_Voice_Quote_Number__c>'
               }	   
           }
           if (document.forms[0].NVSOE_1.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble__c>'+encodeXml(document.forms[0].NVSOE_1.value.substring(0,255))+'</Network_Voice_SOE_Ensemble__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble__c>'+encodeXml(document.forms[0].NVSOE_1.value.substring(0,255))+'</Network_Voice_SOE_Ensemble__c>'
        	   }
           }             
           if (document.forms[0].NVPON_1.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].NVPON_1.value.substring(0,255))+'</Network_Voice_PON_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].NVPON_1.value.substring(0,255))+'</Network_Voice_PON_Number__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_1.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].NVCiras_1.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].NVCiras_1.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_1.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].NVCircuit_1.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].NVCircuit_1.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_1.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date__c>'+document.forms[0].NVDueDate_1.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date__c>'+document.forms[0].NVDueDate_1.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_1__c>'+document.forms[0].NVIO_1[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_1__c>'+document.forms[0].NVIO_1[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
           }            
//         Order-Info's Network/Voice line 2             
           if (document.forms[0].NVQuote_2.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_2__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_2__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_2__c>'+encodeXml(document.forms[0].NVQuote_2.value.substring(0,255))+'</Network_Voice_Quote_Number_2__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number_2__c>'+encodeXml(document.forms[0].NVQuote_2.value.substring(0,255))+'</Network_Voice_Quote_Number_2__c>'
               }	   
           }
           if (document.forms[0].NVSOE_2.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_2__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_2__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_2__c>'+encodeXml(document.forms[0].NVSOE_2.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_2__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble_2__c>'+encodeXml(document.forms[0].NVSOE_2.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_2__c>'
        	   }
           }             
           if (document.forms[0].NVPON_2.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_2__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_2__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_2__c>'+encodeXml(document.forms[0].NVPON_2.value.substring(0,255))+'</Network_Voice_PON_Number_2__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number_2__c>'+encodeXml(document.forms[0].NVPON_2.value.substring(0,255))+'</Network_Voice_PON_Number_2__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_2.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_2__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_2__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_2__c>'+encodeXml(document.forms[0].NVCiras_2.value.substring(0,255))+'</Network_Voice_CIRRAS_2__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS_2__c>'+encodeXml(document.forms[0].NVCiras_2.value.substring(0,255))+'</Network_Voice_CIRRAS_2__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_2.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_2__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_2__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_2__c>'+encodeXml(document.forms[0].NVCircuit_2.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_2__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_2__c>'+encodeXml(document.forms[0].NVCircuit_2.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_2__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_2.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_2__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_2__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_2__c>'+document.forms[0].NVDueDate_2.value.substring(0,255)+'</Network_Voice_Due_Date_2__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date_2__c>'+document.forms[0].NVDueDate_2.value.substring(0,255)+'</Network_Voice_Due_Date_2__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_2__c>'+document.forms[0].NVIO_2[0].checked.toString()+'</Network_Voice_IO_Required_2__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_2__c>'+document.forms[0].NVIO_2[0].checked.toString()+'</Network_Voice_IO_Required_2__c>'
           }              
//         Order-Info's Network/Voice line 3             
           if (document.forms[0].NVQuote_3.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_3__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_3__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_3__c>'+encodeXml(document.forms[0].NVQuote_3.value.substring(0,255))+'</Network_Voice_Quote_Number_3__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number_3__c>'+encodeXml(document.forms[0].NVQuote_3.value.substring(0,255))+'</Network_Voice_Quote_Number_3__c>'
               }	   
           }
           if (document.forms[0].NVSOE_3.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_3__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_3__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_3__c>'+encodeXml(document.forms[0].NVSOE_3.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_3__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble_3__c>'+encodeXml(document.forms[0].NVSOE_3.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_3__c>'
        	   }
           }             
           if (document.forms[0].NVPON_3.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_3__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_3__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_3__c>'+encodeXml(document.forms[0].NVPON_3.value.substring(0,255))+'</Network_Voice_PON_Number_3__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number_3__c>'+encodeXml(document.forms[0].NVPON_3.value.substring(0,255))+'</Network_Voice_PON_Number_3__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_3.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_3__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_3__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_3__c>'+encodeXml(document.forms[0].NVCiras_3.value.substring(0,255))+'</Network_Voice_CIRRAS_3__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS_3__c>'+encodeXml(document.forms[0].NVCiras_3.value.substring(0,255))+'</Network_Voice_CIRRAS_3__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_3.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_3__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_3__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_3__c>'+encodeXml(document.forms[0].NVCircuit_3.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_3__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_3__c>'+encodeXml(document.forms[0].NVCircuit_3.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_3__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_3.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_3__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_3__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_3__c>'+document.forms[0].NVDueDate_3.value.substring(0,255)+'</Network_Voice_Due_Date_3__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date_3__c>'+document.forms[0].NVDueDate_3.value.substring(0,255)+'</Network_Voice_Due_Date_3__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_3__c>'+document.forms[0].NVIO_3[0].checked.toString()+'</Network_Voice_IO_Required_3__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_3__c>'+document.forms[0].NVIO_3[0].checked.toString()+'</Network_Voice_IO_Required_3__c>'
           }   
//         Order-Info's Network/Voice line 4             
           if (document.forms[0].NVQuote_4.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_4__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_4__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_4__c>'+encodeXml(document.forms[0].NVQuote_4.value.substring(0,255))+'</Network_Voice_Quote_Number_4__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number_4__c>'+encodeXml(document.forms[0].NVQuote_4.value.substring(0,255))+'</Network_Voice_Quote_Number_4__c>'
               }	   
           }
           if (document.forms[0].NVSOE_4.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_4__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_4__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_4__c>'+encodeXml(document.forms[0].NVSOE_4.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_4__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble_4__c>'+encodeXml(document.forms[0].NVSOE_4.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_4__c>'
        	   }
           }             
           if (document.forms[0].NVPON_4.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_4__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_4__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_4__c>'+encodeXml(document.forms[0].NVPON_4.value.substring(0,255))+'</Network_Voice_PON_Number_4__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number_4__c>'+encodeXml(document.forms[0].NVPON_4.value.substring(0,255))+'</Network_Voice_PON_Number_4__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_4.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_4__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_4__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_4__c>'+encodeXml(document.forms[0].NVCiras_4.value.substring(0,255))+'</Network_Voice_CIRRAS_4__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS_4__c>'+encodeXml(document.forms[0].NVCiras_4.value.substring(0,255))+'</Network_Voice_CIRRAS_4__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_4.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_4__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_4__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_4__c>'+encodeXml(document.forms[0].NVCircuit_4.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_4__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_4__c>'+encodeXml(document.forms[0].NVCircuit_4.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_4__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_4.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_4__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_4__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_4__c>'+document.forms[0].NVDueDate_4.value.substring(0,255)+'</Network_Voice_Due_Date_4__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date_4__c>'+document.forms[0].NVDueDate_4.value.substring(0,255)+'</Network_Voice_Due_Date_4__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_4__c>'+document.forms[0].NVIO_4[0].checked.toString()+'</Network_Voice_IO_Required_4__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_4__c>'+document.forms[0].NVIO_4[0].checked.toString()+'</Network_Voice_IO_Required_4__c>'
           }             	   
//         Order-Info's Network/Voice line 5             
           if (document.forms[0].NVQuote_5.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_5__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_5__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_5__c>'+encodeXml(document.forms[0].NVQuote_5.value.substring(0,255))+'</Network_Voice_Quote_Number_5__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number_5__c>'+encodeXml(document.forms[0].NVQuote_5.value.substring(0,255))+'</Network_Voice_Quote_Number_5__c>'
               }	   
           }
           if (document.forms[0].NVSOE_5.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_5__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_5__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_5__c>'+encodeXml(document.forms[0].NVSOE_5.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_5__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble_5__c>'+encodeXml(document.forms[0].NVSOE_5.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_5__c>'
        	   }
           }             
           if (document.forms[0].NVPON_5.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_5__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_5__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_5__c>'+encodeXml(document.forms[0].NVPON_5.value.substring(0,255))+'</Network_Voice_PON_Number_5__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number_5__c>'+encodeXml(document.forms[0].NVPON_5.value.substring(0,255))+'</Network_Voice_PON_Number_5__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_5.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_5__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_5__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_5__c>'+encodeXml(document.forms[0].NVCiras_5.value.substring(0,255))+'</Network_Voice_CIRRAS_5__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS_5__c>'+encodeXml(document.forms[0].NVCiras_5.value.substring(0,255))+'</Network_Voice_CIRRAS_5__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_5.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_5__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_5__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_5__c>'+encodeXml(document.forms[0].NVCircuit_5.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_5__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_5__c>'+encodeXml(document.forms[0].NVCircuit_5.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_5__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_5.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_5__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_5__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_5__c>'+document.forms[0].NVDueDate_5.value.substring(0,255)+'</Network_Voice_Due_Date_5__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date_5__c>'+document.forms[0].NVDueDate_5.value.substring(0,255)+'</Network_Voice_Due_Date_5__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_5__c>'+document.forms[0].NVIO_5[0].checked.toString()+'</Network_Voice_IO_Required_5__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_5__c>'+document.forms[0].NVIO_5[0].checked.toString()+'</Network_Voice_IO_Required_5__c>'
           }              	   
//         Order-Info's Network/Voice line 6             
           if (document.forms[0].NVQuote_6.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_6__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_6__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_6__c>'+encodeXml(document.forms[0].NVQuote_6.value.substring(0,255))+'</Network_Voice_Quote_Number_6__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number_6__c>'+encodeXml(document.forms[0].NVQuote_6.value.substring(0,255))+'</Network_Voice_Quote_Number_6__c>'
               }	   
           }
           if (document.forms[0].NVSOE_6.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_6__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_6__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_6__c>'+encodeXml(document.forms[0].NVSOE_6.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_6__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble_6__c>'+encodeXml(document.forms[0].NVSOE_6.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_6__c>'
        	   }
           }             
           if (document.forms[0].NVPON_6.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_6__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_6__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_6__c>'+encodeXml(document.forms[0].NVPON_6.value.substring(0,255))+'</Network_Voice_PON_Number_6__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number_6__c>'+encodeXml(document.forms[0].NVPON_6.value.substring(0,255))+'</Network_Voice_PON_Number_6__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_6.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_6__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_6__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_6__c>'+encodeXml(document.forms[0].NVCiras_6.value.substring(0,255))+'</Network_Voice_CIRRAS_6__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS_6__c>'+encodeXml(document.forms[0].NVCiras_6.value.substring(0,255))+'</Network_Voice_CIRRAS_6__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_6.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_6__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_6__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_6__c>'+encodeXml(document.forms[0].NVCircuit_6.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_6__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_6__c>'+encodeXml(document.forms[0].NVCircuit_6.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_6__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_6.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_6__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_6__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_6__c>'+document.forms[0].NVDueDate_6.value.substring(0,255)+'</Network_Voice_Due_Date_6__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date_6__c>'+document.forms[0].NVDueDate_6.value.substring(0,255)+'</Network_Voice_Due_Date_6__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_6__c>'+document.forms[0].NVIO_6[0].checked.toString()+'</Network_Voice_IO_Required_6__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_6__c>'+document.forms[0].NVIO_6[0].checked.toString()+'</Network_Voice_IO_Required_6__c>'
           }             	   
//         Order-Info's Network/Voice line 7             
           if (document.forms[0].NVQuote_7.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_7__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_7__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_7__c>'+encodeXml(document.forms[0].NVQuote_7.value.substring(0,255))+'</Network_Voice_Quote_Number_7__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number_7__c>'+encodeXml(document.forms[0].NVQuote_7.value.substring(0,255))+'</Network_Voice_Quote_Number_7__c>'
               }	   
           }
           if (document.forms[0].NVSOE_7.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_7__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_7__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_7__c>'+encodeXml(document.forms[0].NVSOE_7.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_7__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble_7__c>'+encodeXml(document.forms[0].NVSOE_7.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_7__c>'
        	   }
           }             
           if (document.forms[0].NVPON_7.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_7__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_7__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_7__c>'+encodeXml(document.forms[0].NVPON_7.value.substring(0,255))+'</Network_Voice_PON_Number_7__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number_7__c>'+encodeXml(document.forms[0].NVPON_7.value.substring(0,255))+'</Network_Voice_PON_Number_7__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_7.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_7__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_7__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_7__c>'+encodeXml(document.forms[0].NVCiras_7.value.substring(0,255))+'</Network_Voice_CIRRAS_7__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS_7__c>'+encodeXml(document.forms[0].NVCiras_7.value.substring(0,255))+'</Network_Voice_CIRRAS_7__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_7.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_7__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_7__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_7__c>'+encodeXml(document.forms[0].NVCircuit_7.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_7__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_7__c>'+encodeXml(document.forms[0].NVCircuit_7.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_7__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_7.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_7__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_7__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_7__c>'+document.forms[0].NVDueDate_7.value.substring(0,255)+'</Network_Voice_Due_Date_7__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date_7__c>'+document.forms[0].NVDueDate_7.value.substring(0,255)+'</Network_Voice_Due_Date_7__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_7__c>'+document.forms[0].NVIO_7[0].checked.toString()+'</Network_Voice_IO_Required_7__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_7__c>'+document.forms[0].NVIO_7[0].checked.toString()+'</Network_Voice_IO_Required_7__c>'
           }   
//         Order-Info's Network/Voice line 8             
           if (document.forms[0].NVQuote_8.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_8__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_8__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_8__c>'+encodeXml(document.forms[0].NVQuote_8.value.substring(0,255))+'</Network_Voice_Quote_Number_8__c>'
        	   }
               else {
                    APIFieldList = '<Network_Voice_Quote_Number_8__c>'+encodeXml(document.forms[0].NVQuote_8.value.substring(0,255))+'</Network_Voice_Quote_Number_8__c>'
               }	   
           }
           if (document.forms[0].NVSOE_8.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_8__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_8__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_8__c>'+encodeXml(document.forms[0].NVSOE_8.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_8__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_SOE_Ensemble_8__c>'+encodeXml(document.forms[0].NVSOE_8.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_8__c>'
        	   }
           }             
           if (document.forms[0].NVPON_8.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_8__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_8__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_8__c>'+encodeXml(document.forms[0].NVPON_8.value.substring(0,255))+'</Network_Voice_PON_Number_8__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_PON_Number_8__c>'+encodeXml(document.forms[0].NVPON_8.value.substring(0,255))+'</Network_Voice_PON_Number_8__c>' 
        	   }
           }               
           if (document.forms[0].NVCiras_8.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_8__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_8__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_8__c>'+encodeXml(document.forms[0].NVCiras_8.value.substring(0,255))+'</Network_Voice_CIRRAS_8__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_CIRRAS_8__c>'+encodeXml(document.forms[0].NVCiras_8.value.substring(0,255))+'</Network_Voice_CIRRAS_8__c>'
        	   }
           }               
           if (document.forms[0].NVCircuit_8.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_8__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_8__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_8__c>'+encodeXml(document.forms[0].NVCircuit_8.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_8__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_8__c>'+encodeXml(document.forms[0].NVCircuit_8.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_8__c>' 
        	   }
           }               
           if (document.forms[0].NVDueDate_8.value.substring(0,255) == ''){
        	   if (APIFieldsToNull.length > 0){
        		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_8__c</urn1:fieldsToNull>'
        	   }
        	   else {
        		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_8__c</urn1:fieldsToNull>'  
        	   }
           }
           else {
        	   if (APIFieldList.length > 0) {
        	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_8__c>'+document.forms[0].NVDueDate_8.value.substring(0,255)+'</Network_Voice_Due_Date_8__c>'
        	   }
        	   else {
        		   APIFieldList = '<Network_Voice_Due_Date_8__c>'+document.forms[0].NVDueDate_8.value.substring(0,255)+'</Network_Voice_Due_Date_8__c>'
        	   }
           }             
       	   if (APIFieldList.length > 0){
        		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_8__c>'+document.forms[0].NVIO_8[0].checked.toString()+'</Network_Voice_IO_Required_8__c>'
           }
           else {
        		   APIFieldList = '<Network_Voice_IO_Required_8__c>'+document.forms[0].NVIO_8[0].checked.toString()+'</Network_Voice_IO_Required_8__c>'
           }              	   
     
   	if (document.forms[0].TypeService_1[document.forms[0].TypeService_1.selectedIndex].text == ''){
 	   if (APIFieldsToNull.length > 0){
 		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'
 	   }
 	   else {
 		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'  
 	   }
    }
    else {
 	   if (APIFieldList.length > 0) {
 	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type__c>'+document.forms[0].TypeService_1[document.forms[0].TypeService_1.selectedIndex].text+'</Network_Voice_Service_Type__c>'
 	   }
 	   else {
 		  APIFieldList = '<Network_Voice_Service_Type__c>'+document.forms[0].TypeService_1[document.forms[0].TypeService_1.selectedIndex].text+'</Network_Voice_Service_Type__c>'  
 	   }
    }           
   	if (document.forms[0].TypeService_2[document.forms[0].TypeService_2.selectedIndex].text == ''){
  	   if (APIFieldsToNull.length > 0){
  		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_2__c</urn1:fieldsToNull>'
  	   }
  	   else {
  		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_2__c</urn1:fieldsToNull>'  
  	   }
     }
     else {
  	   if (APIFieldList.length > 0) {
  	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_2__c>'+document.forms[0].TypeService_2[document.forms[0].TypeService_2.selectedIndex].text+'</Network_Voice_Service_Type_2__c>'
  	   }
  	   else {
  		 APIFieldList = '<Network_Voice_Service_Type_2__c>'+document.forms[0].TypeService_2[document.forms[0].TypeService_2.selectedIndex].text+'</Network_Voice_Service_Type_2__c>' 
  	   }
     }            
   	if (document.forms[0].TypeService_3[document.forms[0].TypeService_3.selectedIndex].text == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_3__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_3__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_3__c>'+document.forms[0].TypeService_3[document.forms[0].TypeService_3.selectedIndex].text+'</Network_Voice_Service_Type_3__c>'
   	   }
   	   else {
   		APIFieldList = '<Network_Voice_Service_Type_3__c>'+document.forms[0].TypeService_3[document.forms[0].TypeService_3.selectedIndex].text+'</Network_Voice_Service_Type_3__c>'  
   	   }
      } 
   	if (document.forms[0].TypeService_4[document.forms[0].TypeService_4.selectedIndex].text == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_4__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_4__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_4__c>'+document.forms[0].TypeService_4[document.forms[0].TypeService_4.selectedIndex].text+'</Network_Voice_Service_Type_4__c>'
   	   }
   	   else {
   		APIFieldList = '<Network_Voice_Service_Type_4__c>'+document.forms[0].TypeService_4[document.forms[0].TypeService_4.selectedIndex].text+'</Network_Voice_Service_Type_4__c>' 
   	   }
      }        	
   	if (document.forms[0].TypeService_5[document.forms[0].TypeService_5.selectedIndex].text == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_5__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_5__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_5__c>'+document.forms[0].TypeService_5[document.forms[0].TypeService_5.selectedIndex].text+'</Network_Voice_Service_Type_5__c>'
   	   }
   	   else {
   		APIFieldList = '<Network_Voice_Service_Type_5__c>'+document.forms[0].TypeService_5[document.forms[0].TypeService_5.selectedIndex].text+'</Network_Voice_Service_Type_5__c>'  
   	   }
      } 
   	if (document.forms[0].TypeService_6[document.forms[0].TypeService_6.selectedIndex].text == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_6__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_6__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_6__c>'+document.forms[0].TypeService_6[document.forms[0].TypeService_6.selectedIndex].text+'</Network_Voice_Service_Type_6__c>'
   	   }
   	   else {
   		APIFieldList = '<Network_Voice_Service_Type_6__c>'+document.forms[0].TypeService_6[document.forms[0].TypeService_6.selectedIndex].text+'</Network_Voice_Service_Type_6__c>' 
   	   }
      } 
   	if (document.forms[0].TypeService_7[document.forms[0].TypeService_7.selectedIndex].text == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_7__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_7__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_7__c>'+document.forms[0].TypeService_7[document.forms[0].TypeService_7.selectedIndex].text+'</Network_Voice_Service_Type_7__c>'
   	   }
   	   else {
   		APIFieldList = '<Network_Voice_Service_Type_7__c>'+document.forms[0].TypeService_7[document.forms[0].TypeService_7.selectedIndex].text+'</Network_Voice_Service_Type_7__c>'  
   	   }
      } 
   	if (document.forms[0].TypeService_8[document.forms[0].TypeService_8.selectedIndex].text == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_8__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_8__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_8__c>'+document.forms[0].TypeService_8[document.forms[0].TypeService_8.selectedIndex].text+'</Network_Voice_Service_Type_8__c>'
   	   }
   	   else {
   		APIFieldList = '<Network_Voice_Service_Type_8__c>'+document.forms[0].TypeService_8[document.forms[0].TypeService_8.selectedIndex].text+'</Network_Voice_Service_Type_8__c>'  
   	   }
      }  
   	if (document.forms[0].ICAREComments.value == ''){
   	   if (APIFieldsToNull.length > 0){
   		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'
   	   }
   	   else {
   		   APIFieldsToNull = '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'  
   	   }
      }
      else {
   	   if (APIFieldList.length > 0) {
   	       APIFieldList = APIFieldList + '<Remarks__c>'+ encodeXml(document.forms[0].ICAREComments.value) +'</Remarks__c>'
   	   }
   	   else {
   		APIFieldList = '<Remarks__c>'+ encodeXml(document.forms[0].ICAREComments.value) +'</Remarks__c>' 
   	   }
      } 
       
      // because of SFDC setting on the Order Information Record the first call must be a query to see if there is a existing record.
       // if an existing record is found the ID field will be returned to be used in the Update call
      
      // UTable = 'Order_Information_Record__c'
       
//          if (document.forms[0].SFDCTypeKey.value != "C") {
//              UTable = 'Orders__c'
//              UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Id FROM Orders__c WHERE '+UOppCase+' ='+ "'" + document.forms[0].SFDCOppKey.value + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'	   
//          }
//          else {
    	   UTable = 'Order_Information_Record__c'
    	   UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Id FROM Order_Information_Record__c WHERE '+UOppCase+' ='+ "'" + document.forms[0].SFDCOppKey.value + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'	   
//          }	   

       UAction = 'query'           
       processTable2()
       CreateUpdateHistory(document.forms[0].SFDCOppKey.value, 'Query OIR', escape(xmlHttp.responseXML.xml))
       var enode = xmlHttp.responseXML.documentElement; 
       var eitems = enode.getElementsByTagName("detail");
       if (eitems.length > 0){
	       if (getNodeValue2(enode,'sf:exceptionMessage','') != '') {
	    	   document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'sf:exceptionMessage','') 
	           document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'sf:exceptionCode','')
	           document.forms[0].errorsect.value = "SFDC Order Information Record Query"
	           rtn = getNodeValue2(enode,'sf:exceptionMessage','')
	           return;
           } // end if
       } // end if
       var eitems = enode.getElementsByTagName("queryResponse");
       if (getNodeValue2(enode,'sf:Id','') != "") {
          UAction = 'update'
//          if (document.forms[0].SFDCTypeKey.value != "C") {
//        	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Orders__c"><urn1:Id>'+getNodeValue2(enode,'sf:Id','')+'</urn1:Id>'+APIFieldsToNull+APIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
//          }
//          else {
        	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Order_Information_Record__c"><urn1:Id>'+getNodeValue2(enode,'sf:Id','')+'</urn1:Id>'+APIFieldsToNull+APIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
//          }		  
       	  processTable2()
          CreateUpdateHistory(document.forms[0].SFDCOppKey.value, 'Update OIR', escape(xmlHttp.responseXML.xml))
          var enode = xmlHttp.responseXML.documentElement; 
          var eitems = enode.getElementsByTagName("errors");
          if (eitems.length > 0){
	          if (getNodeValue2(enode,'message','') != '') {
	        	  document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
	              document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
	              document.forms[0].errorsect.value = "SFDC Order Information Record Update"
	              rtn = getNodeValue2(enode,'message','')	  
	              return;
              } // end if
          } // end if
      } // end if
      else {
          UAction = 'create'
//          if (document.forms[0].SFDCTypeKey.value != "C") {
//        	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+UOppCase+'>'+document.forms[0].SFDCOppKey.value+'</urn1:'+UOppCase+'><RecordTypeId>012J00000004TiL</RecordTypeId>'+APIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
//         }
//          else {
        	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Order_Information_Record__c"><urn1:'+UOppCase+'>'+document.forms[0].SFDCOppKey.value+'</urn1:'+UOppCase+'>'+APIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
//          }		  

          processTable2()
          CreateUpdateHistory(document.forms[0].SFDCOppKey.value, 'Create OIR', escape(xmlHttp.responseXML.xml))
          var enode = xmlHttp.responseXML.documentElement; 
          var eitems = enode.getElementsByTagName("errors");
          if (eitems.length > 0){
	          if (getNodeValue2(enode,'message','') != '') {
	              document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
	              document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
	              document.forms[0].errorsect.value = "SFDC Order Information Record Create"
	              rtn = getNodeValue2(enode,'message','')
	              return;
              } // end if
          } // end if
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
      
	 document.forms[0].SFDCErrorFound.value = 'SFDC data update experenced an error. Data update terminated'
     return;

} // end catch
} // end function

function SFDCLoginOther() {
	    debugger
	    xmlHttpLogin = new Document();
	    histhttplogin = fnc_createXMLHttpRequest();
	    if (xmlHttpLogin==null)  {
	        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
	        return;
	    }
	    var resultXML = fnc_SFDCSOAPUpdate("AgSFDCSOAPUpdate", BuildXMLVariables(), ptloop, UAction, uData2)
		if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
			xmlHttpLoginParser = new DOMParser();
			xmlHttpLogin = xmlHttpLoginParser.parseFromString(resultXML, "text/html");
			histhttplogin = resultXML;
		}
		else {
			document.forms[0].SFDCErrorFound.value = 'SFDC data update experenced an error. Data update terminated'
		    return;
		}    
          
		     var enode = xmlHttpLogin.documentElement; 
             var eitems = enode.getElementsByTagName("detail");
             if (eitems.length > 0){
		        if (getNodeValue2(enode,'sf:exceptionCode',' ') != '') {
		        	CreateUpdateHistoryOther(document.forms[0].SFDCOppKey.value, 'UpdateLogin', escape(histhttplogin))
		             document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'sf:exceptionMessage','') 
		             document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'sf:exceptionCode','')
		             document.forms[0].errorsect.value = "SFDC Login"
		             rtn = document.forms[0].SOAPErrorMessage.value
                     return;
                }
             }       
             UsessId = enode.getElementsByTagName("sessionId")[0].textContent;
             usfdcurl = enode.getElementsByTagName("serverUrl")[0].textContent;
		     if (DeleteSPW != " ") {
		     // Remove ASPWeb__c from Opportunity Table
		    	 ptloop = 'ptloop1';
		         if (recordType != "C") {
                     UTable = 'Opportunity'}
                 else {
                     UTable = 'Case'}   
		         
                 UAction = 'update'
            
                 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:'+UTable+'"><urn1:Id>'+DeleteSPW+'</urn1:Id><ASPWeb__c>'+' '+'</ASPWeb__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
                 processTable2Other()
                 CreateUpdateHistoryOther(DeleteSPW, 'Delete', escape(histhttp))
                 var enode = xmlHttp.documentElement; 
                 var eitems = enode.getElementsByTagName("errors");
                 if (eitems.length > 0){
		             if (getNodeValue2(enode,'message','') != '') {
		            	 showDialog('Warning',getNodeValue2(enode,'message',''),'warning','N','N','Y')
		                 rtn = 'Not Deleted';
		                 return 
                     } // end if
                 }    
                 else {
                    rtn = 'Deleted'
                    return 
                 }// end if    
                 
             } // end if
		     
             // Update Opportunity Table
		     document.forms[0].SOAPErrorMessage.value = ''
		     SPWOppKey()
             if (document.forms[0].SFDCTypeKey.value != "C") {
            	 ptloop = 'ptloop2';
                 UTable = 'Opportunity'
                 UAction = 'update'
                 UOppCase = 'Opportunity__c'  // this field is used later when updating the Order Information Record Object
//            	 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Opportunity"><urn1:Id>'+document.forms[0].SFDCOppKey.value+'</urn1:Id><ASPWeb__c>'+SPWUNID+'</ASPWeb__c><Custom_Contract_Number__c>'+document.forms[0].ASPContract.value+'</Custom_Contract_Number__c><LiveLink_URL__c>'+document.forms[0].LiveLinkURL.value+'</LiveLink_URL__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
                 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Opportunity"><urn1:Id>'+document.forms[0].SFDCOppKey.value+'</urn1:Id><ASPWeb__c>'+SPWUNID+'</ASPWeb__c><LiveLink_URL__c>'+document.forms[0].LiveLinkURL.value+'</LiveLink_URL__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
 
                 processTable2Other()
                 CreateUpdateHistoryOther(document.forms[0].SFDCOppKey.value, 'UpdateOpportunity', escape(histhttp))
                 var enode = xmlHttp.documentElement; 
                 var eitems = enode.getElementsByTagName("errors");
                 if (eitems.length > 0){
		             if (getNodeValue2(enode,'message','') != '') {
		            	 document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
		                 document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
		                 document.forms[0].errorsect.value = "SFDC Opportunity Update"
		                 rtn = getNodeValue2(enode,'message','')
		                 return;
                     } // end if
                 } // end if
             } // end if
             
            // Update Case Table
             if (document.forms[0].SFDCTypeKey.value == "C") {
            	 ptloop = 'ptloop3';
                 UTable = 'Case'
                 UAction = 'update'
                 UOppCase = 'Account_Case__c'
                // var billing = document.forms[0].SkillSet8.checked 
                // var aspWeb = document.forms[0].UNID.value;
                 var aspWeb = SPWUNID
                 var status;
                 switch(document.forms[0].Status.value){
                        case "Approved": 
                          status = "In Review"                             
                          break
                        case "Returned to Sales": 
                          status = "Need More Info from User"                             
                          break
                        case "On Hold": 
                          status = "On Hold"                             
                          break
                        case "Completed": 
                          status = "Closed"                             
                          break    
                 }

                 var CPE =  document.forms[0].SkillSet1.checked
                 var voice =  document.forms[0].SkillSet2.checked 
                 var network =  document.forms[0].SkillSet3.checked 
                 var LD =  document.forms[0].SkillSet5.checked 
                 var HSI =  document.forms[0].SkillSet6.checked 
                 var ECI =  document.forms[0].SkillSet7.checked 
                 var winBack = document.forms[0].SkillSet4.checked 
                 var centrex = document.forms[0].SkillSet9.checked
                 
                 
                 UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Case"><urn1:Id>'+document.forms[0].SFDCOppKey.value+'</urn1:Id><ASPWeb__c>'+aspWeb+'</ASPWeb__c><Status>'+status+'</Status><Centrex__c>'+centrex+'</Centrex__c><CPE__c>'+CPE+'</CPE__c><Voice__c>'+voice+'</Voice__c><Network__c>'+network+'</Network__c><Long_Distance__c>'+LD+'</Long_Distance__c><HSI__c>'+HSI+'</HSI__c><ECI__c>'+ECI+'</ECI__c><Winback__c>'+winBack+'</Winback__c></urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'       
                 processTable2Other()
                 CreateUpdateHistoryOther(document.forms[0].SFDCOppKey.value, 'Update Case', escape(histhttp))
                 var enode = xmlHttp.documentElement; 
                 var eitems = enode.getElementsByTagName("errors");
                 if (eitems.length > 0){
		             if (getNodeValue2(enode,'message','') != '') {
		            	 document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
		                 document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
		                 document.forms[0].errorsect.value = "SFDC Case Update"
		                 rtn = getNodeValue2(enode,'message','')	 
		                 return;
                     } // end if
                 } // end if
             } // end if             
           //  Create/Update Order Information Record
             var myDate=new Date();
             myDate.setFullYear(2013,04,07); // subtract 1 from month.  Jan = 0
             var docDate = new Date(document.forms[0].Date_Created.value)
             if (docDate.getTime() >= myDate.getTime() && document.forms[0].SFDCTypeKey.value == "O") {
                 return
             }    
//           xBilling_Account_Number__c = document.forms[0].BillingAccount.value.substring(0,255)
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
          	       APIFieldList = APIFieldList + '<Billing_Account_Number__c>'+ encodeXml(document.forms[0].BillingAccount.value) +'</Billing_Account_Number__c>'
          	   }
          	   else {
          		 APIFieldList = '<Billing_Account_Number__c>'+ encodeXml(document.forms[0].BillingAccount.value) +'</Billing_Account_Number__c>'  
          	   }
             } 
//           xSPW_Status__c = document.forms[0].Status.value           
             if (document.forms[0].Status.value == '') {
          	   if (APIFieldsToNull.length > 0){
          		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>SPW_Status__c</urn1:fieldsToNull>'
          	   }
          	   else {
          		   APIFieldsToNull = '<urn1:fieldsToNull>SPW_Status__c</urn1:fieldsToNull>'  
          	   }
             } 
             else {
          	   if (APIFieldList.length > 0) {          		   
          	       APIFieldList = APIFieldList + '<SPW_Status__c>'+document.forms[0].Status.value+'</SPW_Status__c>'
          	   }
          	   else {
          		 APIFieldList = '<SPW_Status__c>'+document.forms[0].Status.value+'</SPW_Status__c>'
          	   }
             }           
//           xBan_ID__c = document.forms[0].BanID.value.substring(0,15)
             if (document.forms[0].BanID.value == '') {
          	   if (APIFieldsToNull.length > 0){
          		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Ban_ID__c</urn1:fieldsToNull>'
          	   }
          	   else {
          		   APIFieldsToNull = '<urn1:fieldsToNull>Ban_ID__c</urn1:fieldsToNull>'  
          	   }
             } 
             else {
          	   if (APIFieldList.length > 0) {
          	       APIFieldList = APIFieldList + '<Ban_ID__c>'+document.forms[0].BanID.value.substring(0,15)+'</Ban_ID__c>'
          	   }
          	   else {
          		 APIFieldList = '<Ban_ID__c>'+document.forms[0].BanID.value.substring(0,15)+'</Ban_ID__c>' 
          	   }
             }
//           xCRB_Account__c = document.forms[0].CRBAccount.value.substring(0,15)
             if (document.forms[0].CRBAccount.value.substring(0,15) == '') {
          	   if (APIFieldsToNull.length > 0){
          		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CRB_Account__c</urn1:fieldsToNull>'
          	   }
          	   else {
          		   APIFieldsToNull = '<urn1:fieldsToNull>CRB_Account__c</urn1:fieldsToNull>'  
          	   }
             } 
             else {
          	   if (APIFieldList.length > 0) {
          	       APIFieldList = APIFieldList +'<CRB_Account__c>'+encodeXml(document.forms[0].CRBAccount.value.substring(0,15))+'</CRB_Account__c>'
          	   }
          	   else {
          		 APIFieldList = '<CRB_Account__c>'+encodeXml(document.forms[0].CRBAccount.value.substring(0,15))+'</CRB_Account__c>' 
          	   }
             }
//           xNIBS_Master_ID__c = document.forms[0].NIBSAccount.value.substring(0,15)
             if (document.forms[0].NIBSAccount.value.substring(0,15) == '') {
          	   if (APIFieldsToNull.length > 0){
          		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>NIBS_Master_ID__c</urn1:fieldsToNull>'
          	   }
          	   else {
          		   APIFieldsToNull = '<urn1:fieldsToNull>NIBS_Master_ID__c</urn1:fieldsToNull>'  
          	   }
             } 
             else {
          	   if (APIFieldList.length > 0) {
          	       APIFieldList = APIFieldList + '<NIBS_Master_ID__c>'+encodeXml(document.forms[0].NIBSAccount.value.substring(0,15))+'</NIBS_Master_ID__c>'
          	   }
          	   else {
          		 APIFieldList = '<NIBS_Master_ID__c>'+encodeXml(document.forms[0].NIBSAccount.value.substring(0,15))+'</NIBS_Master_ID__c>'
          	   }
             }
//           xContract_Number__c = document.forms[0].ASPContract.value
        	   if (APIFieldList.length > 0) {
          	       APIFieldList = APIFieldList + '<Contract_Number__c>'+document.forms[0].ASPContract.value+'</Contract_Number__c>'
          	   }
        	   else
        		   {
        		   APIFieldList = '<Contract_Number__c>'+document.forms[0].ASPContract.value+'</Contract_Number__c>'
        		   }
//             xCPE_Job_Number__c = document.forms[0].JobMacDrop.value.substring(0,255)
               if (document.forms[0].JobMacDrop.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Job_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Job_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<CPE_Job_Number__c>'+encodeXml(document.forms[0].JobMacDrop.value.substring(0,255))+'</CPE_Job_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<CPE_Job_Number__c>'+encodeXml(document.forms[0].JobMacDrop.value.substring(0,255))+'</CPE_Job_Number__c>'  
            	   }
               }            
//             xCPE_Work_Order_Number__c = document.forms[0].WorkOrder.value.substring(0,255)
               if (document.forms[0].WorkOrder.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Work_Order_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Work_Order_Number__C</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].WorkOrder.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<CPE_Work_Order_Number__c>'+encodeXml(document.forms[0].WorkOrder.value.substring(0,255))+'</CPE_Work_Order_Number__c>'
            	   }
               }             
//             xCPE_PO_Number__c = document.forms[0].NIBSPO.value.substring(0,255)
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
//             xWarranty_Number__c = document.forms[0].Warranty.value.substring(0,255)
               if (document.forms[0].Warranty.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Warranty_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Warranty_Number__c>'+encodeXml(document.forms[0].Warranty.value.substring(0,255))+'</Warranty_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Warranty_Number__c>'+encodeXml(document.forms[0].Warranty.value.substring(0,255))+'</Warranty_Number__c>'  
            	   }
               }             
//             xCPE_Quote__c = document.forms[0].CPEDQuote.value.substring(0,255)
               if (document.forms[0].CPEDQuote.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>CPE_Quote__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>CPE_Quote__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<CPE_Quote__c>'+encodeXml(document.forms[0].CPEDQuote.value.substring(0,255))+'</CPE_Quote__c>'
            	   }
            	   else {
            		   APIFieldList = '<CPE_Quote__c>'+encodeXml(document.forms[0].CPEDQuote.value.substring(0,255))+'</CPE_Quote__c>' 
            	   }
               }
//             xSAP_IO_Number__c = document.forms[0].SAPIO.value.substring(0,255)
               if (document.forms[0].SAPIO.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>SAP_IO_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIO.value.substring(0,255))+'</SAP_IO_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<SAP_IO_Number__c>'+encodeXml(document.forms[0].SAPIO.value.substring(0,255))+'</SAP_IO_Number__c>'  
            	   }
               }
//             xMaintenance_Quote_Number__c = document.forms[0].CenturionDQuote.value.substring(0,255)
               if (document.forms[0].CenturionDQuote.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Maintenance_Quote_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Maintenance_Quote_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Maintenance_Quote_Number__c>'+encodeXml(document.forms[0].CenturionDQuote.value.substring(0,15))+'</Maintenance_Quote_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Maintenance_Quote_Number__c>'+encodeXml(document.forms[0].CenturionDQuote.value.substring(0,15))+'</Maintenance_Quote_Number__c>'
            	   }
               }             
//             xMaintenance_Service_Contract_Number__c = document.forms[0].WarrantyNbr.value.substring(0,255)
               if (document.forms[0].WarrantyNbr.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Maintenance_Service_Contract_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Maintenance_Service_Contract_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Maintenance_Service_Contract_Number__c>'+encodeXml(document.forms[0].WarrantyNbr.value.substring(0,15))+'</Maintenance_Service_Contract_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Maintenance_Service_Contract_Number__c>'+encodeXml(document.forms[0].WarrantyNbr.value.substring(0,15))+'</Maintenance_Service_Contract_Number__c>'
            	   }
               }
//             xLD_Account_Number__c = document.forms[0].LDAccountNbr.value.substring(0,255)
               if (document.forms[0].LDAccountNbr.value.substring(0,255) == '') {
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>LD_Account_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>LD_Account_Number__c</urn1:fieldsToNull>'  
            	   }
               } 
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<LD_Account_Number__c>'+encodeXml(document.forms[0].LDAccountNbr.value.substring(0,15))+'</LD_Account_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<LD_Account_Number__c>'+encodeXml(document.forms[0].LDAccountNbr.value.substring(0,15))+'</LD_Account_Number__c>'
            	   }
               }
//             Order-Info's Network/Voice line 1             
               if (document.forms[0].NVQuote_1.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number__c>'+encodeXml(document.forms[0].NVQuote_1.value.substring(0,255))+'</Network_Voice_Quote_Number__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number__c>'+encodeXml(document.forms[0].NVQuote_1.value.substring(0,255))+'</Network_Voice_Quote_Number__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_1.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble__c>'+encodeXml(document.forms[0].NVSOE_1.value.substring(0,255))+'</Network_Voice_SOE_Ensemble__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble__c>'+encodeXml(document.forms[0].NVSOE_1.value.substring(0,255))+'</Network_Voice_SOE_Ensemble__c>'
            	   }
               }             
               if (document.forms[0].NVPON_1.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].NVPON_1.value.substring(0,255))+'</Network_Voice_PON_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number__c>'+encodeXml(document.forms[0].NVPON_1.value.substring(0,255))+'</Network_Voice_PON_Number__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_1.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].NVCiras_1.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS__c>'+encodeXml(document.forms[0].NVCiras_1.value.substring(0,255))+'</Network_Voice_CIRRAS__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_1.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].NVCircuit_1.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number__c>'+encodeXml(document.forms[0].NVCircuit_1.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_1.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date__c>'+document.forms[0].NVDueDate_1.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date__c>'+document.forms[0].NVDueDate_1.value.substring(0,255)+'</Network_Voice_Due_Date__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_1__c>'+document.forms[0].NVIO_1[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_1__c>'+document.forms[0].NVIO_1[0].checked.toString()+'</Network_Voice_IO_Required_1__c>'
               }            
//             Order-Info's Network/Voice line 2             
               if (document.forms[0].NVQuote_2.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_2__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_2__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_2__c>'+encodeXml(document.forms[0].NVQuote_2.value.substring(0,255))+'</Network_Voice_Quote_Number_2__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number_2__c>'+encodeXml(document.forms[0].NVQuote_2.value.substring(0,255))+'</Network_Voice_Quote_Number_2__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_2.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_2__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_2__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_2__c>'+encodeXml(document.forms[0].NVSOE_2.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_2__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble_2__c>'+encodeXml(document.forms[0].NVSOE_2.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_2__c>'
            	   }
               }             
               if (document.forms[0].NVPON_2.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_2__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_2__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_2__c>'+encodeXml(document.forms[0].NVPON_2.value.substring(0,255))+'</Network_Voice_PON_Number_2__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number_2__c>'+encodeXml(document.forms[0].NVPON_2.value.substring(0,255))+'</Network_Voice_PON_Number_2__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_2.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_2__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_2__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_2__c>'+encodeXml(document.forms[0].NVCiras_2.value.substring(0,255))+'</Network_Voice_CIRRAS_2__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS_2__c>'+encodeXml(document.forms[0].NVCiras_2.value.substring(0,255))+'</Network_Voice_CIRRAS_2__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_2.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_2__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_2__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_2__c>'+encodeXml(document.forms[0].NVCircuit_2.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_2__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_2__c>'+encodeXml(document.forms[0].NVCircuit_2.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_2__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_2.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_2__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_2__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_2__c>'+document.forms[0].NVDueDate_2.value.substring(0,255)+'</Network_Voice_Due_Date_2__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date_2__c>'+document.forms[0].NVDueDate_2.value.substring(0,255)+'</Network_Voice_Due_Date_2__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_2__c>'+document.forms[0].NVIO_2[0].checked.toString()+'</Network_Voice_IO_Required_2__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_2__c>'+document.forms[0].NVIO_2[0].checked.toString()+'</Network_Voice_IO_Required_2__c>'
               }              
//             Order-Info's Network/Voice line 3             
               if (document.forms[0].NVQuote_3.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_3__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_3__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_3__c>'+encodeXml(document.forms[0].NVQuote_3.value.substring(0,255))+'</Network_Voice_Quote_Number_3__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number_3__c>'+encodeXml(document.forms[0].NVQuote_3.value.substring(0,255))+'</Network_Voice_Quote_Number_3__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_3.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_3__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_3__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_3__c>'+encodeXml(document.forms[0].NVSOE_3.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_3__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble_3__c>'+encodeXml(document.forms[0].NVSOE_3.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_3__c>'
            	   }
               }             
               if (document.forms[0].NVPON_3.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_3__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_3__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_3__c>'+encodeXml(document.forms[0].NVPON_3.value.substring(0,255))+'</Network_Voice_PON_Number_3__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number_3__c>'+encodeXml(document.forms[0].NVPON_3.value.substring(0,255))+'</Network_Voice_PON_Number_3__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_3.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_3__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_3__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_3__c>'+encodeXml(document.forms[0].NVCiras_3.value.substring(0,255))+'</Network_Voice_CIRRAS_3__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS_3__c>'+encodeXml(document.forms[0].NVCiras_3.value.substring(0,255))+'</Network_Voice_CIRRAS_3__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_3.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_3__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_3__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_3__c>'+encodeXml(document.forms[0].NVCircuit_3.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_3__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_3__c>'+encodeXml(document.forms[0].NVCircuit_3.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_3__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_3.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_3__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_3__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_3__c>'+document.forms[0].NVDueDate_3.value.substring(0,255)+'</Network_Voice_Due_Date_3__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date_3__c>'+document.forms[0].NVDueDate_3.value.substring(0,255)+'</Network_Voice_Due_Date_3__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_3__c>'+document.forms[0].NVIO_3[0].checked.toString()+'</Network_Voice_IO_Required_3__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_3__c>'+document.forms[0].NVIO_3[0].checked.toString()+'</Network_Voice_IO_Required_3__c>'
               }   
//             Order-Info's Network/Voice line 4             
               if (document.forms[0].NVQuote_4.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_4__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_4__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_4__c>'+encodeXml(document.forms[0].NVQuote_4.value.substring(0,255))+'</Network_Voice_Quote_Number_4__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number_4__c>'+encodeXml(document.forms[0].NVQuote_4.value.substring(0,255))+'</Network_Voice_Quote_Number_4__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_4.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_4__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_4__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_4__c>'+encodeXml(document.forms[0].NVSOE_4.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_4__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble_4__c>'+encodeXml(document.forms[0].NVSOE_4.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_4__c>'
            	   }
               }             
               if (document.forms[0].NVPON_4.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_4__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_4__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_4__c>'+encodeXml(document.forms[0].NVPON_4.value.substring(0,255))+'</Network_Voice_PON_Number_4__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number_4__c>'+encodeXml(document.forms[0].NVPON_4.value.substring(0,255))+'</Network_Voice_PON_Number_4__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_4.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_4__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_4__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_4__c>'+encodeXml(document.forms[0].NVCiras_4.value.substring(0,255))+'</Network_Voice_CIRRAS_4__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS_4__c>'+encodeXml(document.forms[0].NVCiras_4.value.substring(0,255))+'</Network_Voice_CIRRAS_4__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_4.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_4__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_4__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_4__c>'+encodeXml(document.forms[0].NVCircuit_4.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_4__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_4__c>'+encodeXml(document.forms[0].NVCircuit_4.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_4__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_4.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_4__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_4__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_4__c>'+document.forms[0].NVDueDate_4.value.substring(0,255)+'</Network_Voice_Due_Date_4__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date_4__c>'+document.forms[0].NVDueDate_4.value.substring(0,255)+'</Network_Voice_Due_Date_4__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_4__c>'+document.forms[0].NVIO_4[0].checked.toString()+'</Network_Voice_IO_Required_4__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_4__c>'+document.forms[0].NVIO_4[0].checked.toString()+'</Network_Voice_IO_Required_4__c>'
               }             	   
//             Order-Info's Network/Voice line 5             
               if (document.forms[0].NVQuote_5.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_5__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_5__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_5__c>'+encodeXml(document.forms[0].NVQuote_5.value.substring(0,255))+'</Network_Voice_Quote_Number_5__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number_5__c>'+encodeXml(document.forms[0].NVQuote_5.value.substring(0,255))+'</Network_Voice_Quote_Number_5__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_5.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_5__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_5__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_5__c>'+encodeXml(document.forms[0].NVSOE_5.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_5__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble_5__c>'+encodeXml(document.forms[0].NVSOE_5.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_5__c>'
            	   }
               }             
               if (document.forms[0].NVPON_5.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_5__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_5__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_5__c>'+encodeXml(document.forms[0].NVPON_5.value.substring(0,255))+'</Network_Voice_PON_Number_5__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number_5__c>'+encodeXml(document.forms[0].NVPON_5.value.substring(0,255))+'</Network_Voice_PON_Number_5__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_5.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_5__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_5__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_5__c>'+encodeXml(document.forms[0].NVCiras_5.value.substring(0,255))+'</Network_Voice_CIRRAS_5__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS_5__c>'+encodeXml(document.forms[0].NVCiras_5.value.substring(0,255))+'</Network_Voice_CIRRAS_5__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_5.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_5__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_5__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_5__c>'+encodeXml(document.forms[0].NVCircuit_5.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_5__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_5__c>'+encodeXml(document.forms[0].NVCircuit_5.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_5__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_5.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_5__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_5__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_5__c>'+document.forms[0].NVDueDate_5.value.substring(0,255)+'</Network_Voice_Due_Date_5__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date_5__c>'+document.forms[0].NVDueDate_5.value.substring(0,255)+'</Network_Voice_Due_Date_5__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_5__c>'+document.forms[0].NVIO_5[0].checked.toString()+'</Network_Voice_IO_Required_5__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_5__c>'+document.forms[0].NVIO_5[0].checked.toString()+'</Network_Voice_IO_Required_5__c>'
               }              	   
//             Order-Info's Network/Voice line 6             
               if (document.forms[0].NVQuote_6.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_6__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_6__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_6__c>'+encodeXml(document.forms[0].NVQuote_6.value.substring(0,255))+'</Network_Voice_Quote_Number_6__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number_6__c>'+encodeXml(document.forms[0].NVQuote_6.value.substring(0,255))+'</Network_Voice_Quote_Number_6__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_6.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_6__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_6__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_6__c>'+encodeXml(document.forms[0].NVSOE_6.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_6__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble_6__c>'+encodeXml(document.forms[0].NVSOE_6.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_6__c>'
            	   }
               }             
               if (document.forms[0].NVPON_6.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_6__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_6__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_6__c>'+encodeXml(document.forms[0].NVPON_6.value.substring(0,255))+'</Network_Voice_PON_Number_6__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number_6__c>'+encodeXml(document.forms[0].NVPON_6.value.substring(0,255))+'</Network_Voice_PON_Number_6__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_6.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_6__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_6__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_6__c>'+encodeXml(document.forms[0].NVCiras_6.value.substring(0,255))+'</Network_Voice_CIRRAS_6__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS_6__c>'+encodeXml(document.forms[0].NVCiras_6.value.substring(0,255))+'</Network_Voice_CIRRAS_6__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_6.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_6__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_6__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_6__c>'+encodeXml(document.forms[0].NVCircuit_6.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_6__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_6__c>'+encodeXml(document.forms[0].NVCircuit_6.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_6__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_6.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_6__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_6__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_6__c>'+document.forms[0].NVDueDate_6.value.substring(0,255)+'</Network_Voice_Due_Date_6__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date_6__c>'+document.forms[0].NVDueDate_6.value.substring(0,255)+'</Network_Voice_Due_Date_6__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_6__c>'+document.forms[0].NVIO_6[0].checked.toString()+'</Network_Voice_IO_Required_6__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_6__c>'+document.forms[0].NVIO_6[0].checked.toString()+'</Network_Voice_IO_Required_6__c>'
               }             	   
//             Order-Info's Network/Voice line 7             
               if (document.forms[0].NVQuote_7.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_7__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_7__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_7__c>'+encodeXml(document.forms[0].NVQuote_7.value.substring(0,255))+'</Network_Voice_Quote_Number_7__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number_7__c>'+encodeXml(document.forms[0].NVQuote_7.value.substring(0,255))+'</Network_Voice_Quote_Number_7__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_7.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_7__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_7__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_7__c>'+encodeXml(document.forms[0].NVSOE_7.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_7__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble_7__c>'+encodeXml(document.forms[0].NVSOE_7.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_7__c>'
            	   }
               }             
               if (document.forms[0].NVPON_7.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_7__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_7__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_7__c>'+encodeXml(document.forms[0].NVPON_7.value.substring(0,255))+'</Network_Voice_PON_Number_7__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number_7__c>'+encodeXml(document.forms[0].NVPON_7.value.substring(0,255))+'</Network_Voice_PON_Number_7__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_7.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_7__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_7__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_7__c>'+encodeXml(document.forms[0].NVCiras_7.value.substring(0,255))+'</Network_Voice_CIRRAS_7__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS_7__c>'+encodeXml(document.forms[0].NVCiras_7.value.substring(0,255))+'</Network_Voice_CIRRAS_7__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_7.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_7__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_7__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_7__c>'+encodeXml(document.forms[0].NVCircuit_7.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_7__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_7__c>'+encodeXml(document.forms[0].NVCircuit_7.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_7__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_7.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_7__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_7__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_7__c>'+document.forms[0].NVDueDate_7.value.substring(0,255)+'</Network_Voice_Due_Date_7__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date_7__c>'+document.forms[0].NVDueDate_7.value.substring(0,255)+'</Network_Voice_Due_Date_7__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_7__c>'+document.forms[0].NVIO_7[0].checked.toString()+'</Network_Voice_IO_Required_7__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_7__c>'+document.forms[0].NVIO_7[0].checked.toString()+'</Network_Voice_IO_Required_7__c>'
               }   
//             Order-Info's Network/Voice line 8             
               if (document.forms[0].NVQuote_8.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Quote_Number_8__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Quote_Number_8__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Quote_Number_8__c>'+encodeXml(document.forms[0].NVQuote_8.value.substring(0,255))+'</Network_Voice_Quote_Number_8__c>'
            	   }
                   else {
                        APIFieldList = '<Network_Voice_Quote_Number_8__c>'+encodeXml(document.forms[0].NVQuote_8.value.substring(0,255))+'</Network_Voice_Quote_Number_8__c>'
                   }	   
               }
               if (document.forms[0].NVSOE_8.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_8__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_SOE_Ensemble_8__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList +'<Network_Voice_SOE_Ensemble_8__c>'+encodeXml(document.forms[0].NVSOE_8.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_8__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_SOE_Ensemble_8__c>'+encodeXml(document.forms[0].NVSOE_8.value.substring(0,255))+'</Network_Voice_SOE_Ensemble_8__c>'
            	   }
               }             
               if (document.forms[0].NVPON_8.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_PON_Number_8__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_PON_Number_8__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_PON_Number_8__c>'+encodeXml(document.forms[0].NVPON_8.value.substring(0,255))+'</Network_Voice_PON_Number_8__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_PON_Number_8__c>'+encodeXml(document.forms[0].NVPON_8.value.substring(0,255))+'</Network_Voice_PON_Number_8__c>' 
            	   }
               }               
               if (document.forms[0].NVCiras_8.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_CIRRAS_8__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_CIRRAS_8__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_CIRRAS_8__c>'+encodeXml(document.forms[0].NVCiras_8.value.substring(0,255))+'</Network_Voice_CIRRAS_8__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_CIRRAS_8__c>'+encodeXml(document.forms[0].NVCiras_8.value.substring(0,255))+'</Network_Voice_CIRRAS_8__c>'
            	   }
               }               
               if (document.forms[0].NVCircuit_8.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_8__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Circuit_Phone_Number_8__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Circuit_Phone_Number_8__c>'+encodeXml(document.forms[0].NVCircuit_8.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_8__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Circuit_Phone_Number_8__c>'+encodeXml(document.forms[0].NVCircuit_8.value.substring(0,255))+'</Network_Voice_Circuit_Phone_Number_8__c>' 
            	   }
               }               
               if (document.forms[0].NVDueDate_8.value.substring(0,255) == ''){
            	   if (APIFieldsToNull.length > 0){
            		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Due_Date_8__c</urn1:fieldsToNull>'
            	   }
            	   else {
            		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Due_Date_8__c</urn1:fieldsToNull>'  
            	   }
               }
               else {
            	   if (APIFieldList.length > 0) {
            	       APIFieldList = APIFieldList + '<Network_Voice_Due_Date_8__c>'+document.forms[0].NVDueDate_8.value.substring(0,255)+'</Network_Voice_Due_Date_8__c>'
            	   }
            	   else {
            		   APIFieldList = '<Network_Voice_Due_Date_8__c>'+document.forms[0].NVDueDate_8.value.substring(0,255)+'</Network_Voice_Due_Date_8__c>'
            	   }
               }             
           	   if (APIFieldList.length > 0){
            		   APIFieldList = APIFieldList + '<Network_Voice_IO_Required_8__c>'+document.forms[0].NVIO_8[0].checked.toString()+'</Network_Voice_IO_Required_8__c>'
               }
               else {
            		   APIFieldList = '<Network_Voice_IO_Required_8__c>'+document.forms[0].NVIO_8[0].checked.toString()+'</Network_Voice_IO_Required_8__c>'
               }              	   
         
       	if (document.forms[0].TypeService_1[document.forms[0].TypeService_1.selectedIndex].text == ''){
     	   if (APIFieldsToNull.length > 0){
     		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'
     	   }
     	   else {
     		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type__c</urn1:fieldsToNull>'  
     	   }
        }
        else {
     	   if (APIFieldList.length > 0) {
     	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type__c>'+document.forms[0].TypeService_1[document.forms[0].TypeService_1.selectedIndex].text+'</Network_Voice_Service_Type__c>'
     	   }
     	   else {
     		  APIFieldList = '<Network_Voice_Service_Type__c>'+document.forms[0].TypeService_1[document.forms[0].TypeService_1.selectedIndex].text+'</Network_Voice_Service_Type__c>'  
     	   }
        }           
       	if (document.forms[0].TypeService_2[document.forms[0].TypeService_2.selectedIndex].text == ''){
      	   if (APIFieldsToNull.length > 0){
      		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_2__c</urn1:fieldsToNull>'
      	   }
      	   else {
      		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_2__c</urn1:fieldsToNull>'  
      	   }
         }
         else {
      	   if (APIFieldList.length > 0) {
      	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_2__c>'+document.forms[0].TypeService_2[document.forms[0].TypeService_2.selectedIndex].text+'</Network_Voice_Service_Type_2__c>'
      	   }
      	   else {
      		 APIFieldList = '<Network_Voice_Service_Type_2__c>'+document.forms[0].TypeService_2[document.forms[0].TypeService_2.selectedIndex].text+'</Network_Voice_Service_Type_2__c>' 
      	   }
         }            
       	if (document.forms[0].TypeService_3[document.forms[0].TypeService_3.selectedIndex].text == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_3__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_3__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_3__c>'+document.forms[0].TypeService_3[document.forms[0].TypeService_3.selectedIndex].text+'</Network_Voice_Service_Type_3__c>'
       	   }
       	   else {
       		APIFieldList = '<Network_Voice_Service_Type_3__c>'+document.forms[0].TypeService_3[document.forms[0].TypeService_3.selectedIndex].text+'</Network_Voice_Service_Type_3__c>'  
       	   }
          } 
       	if (document.forms[0].TypeService_4[document.forms[0].TypeService_4.selectedIndex].text == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_4__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_4__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_4__c>'+document.forms[0].TypeService_4[document.forms[0].TypeService_4.selectedIndex].text+'</Network_Voice_Service_Type_4__c>'
       	   }
       	   else {
       		APIFieldList = '<Network_Voice_Service_Type_4__c>'+document.forms[0].TypeService_4[document.forms[0].TypeService_4.selectedIndex].text+'</Network_Voice_Service_Type_4__c>' 
       	   }
          }        	
       	if (document.forms[0].TypeService_5[document.forms[0].TypeService_5.selectedIndex].text == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_5__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_5__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_5__c>'+document.forms[0].TypeService_5[document.forms[0].TypeService_5.selectedIndex].text+'</Network_Voice_Service_Type_5__c>'
       	   }
       	   else {
       		APIFieldList = '<Network_Voice_Service_Type_5__c>'+document.forms[0].TypeService_5[document.forms[0].TypeService_5.selectedIndex].text+'</Network_Voice_Service_Type_5__c>'  
       	   }
          } 
       	if (document.forms[0].TypeService_6[document.forms[0].TypeService_6.selectedIndex].text == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_6__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_6__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_6__c>'+document.forms[0].TypeService_6[document.forms[0].TypeService_6.selectedIndex].text+'</Network_Voice_Service_Type_6__c>'
       	   }
       	   else {
       		APIFieldList = '<Network_Voice_Service_Type_6__c>'+document.forms[0].TypeService_6[document.forms[0].TypeService_6.selectedIndex].text+'</Network_Voice_Service_Type_6__c>' 
       	   }
          } 
       	if (document.forms[0].TypeService_7[document.forms[0].TypeService_7.selectedIndex].text == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_7__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_7__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_7__c>'+document.forms[0].TypeService_7[document.forms[0].TypeService_7.selectedIndex].text+'</Network_Voice_Service_Type_7__c>'
       	   }
       	   else {
       		APIFieldList = '<Network_Voice_Service_Type_7__c>'+document.forms[0].TypeService_7[document.forms[0].TypeService_7.selectedIndex].text+'</Network_Voice_Service_Type_7__c>'  
       	   }
          } 
       	if (document.forms[0].TypeService_8[document.forms[0].TypeService_8.selectedIndex].text == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Network_Voice_Service_Type_8__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Network_Voice_Service_Type_8__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Network_Voice_Service_Type_8__c>'+document.forms[0].TypeService_8[document.forms[0].TypeService_8.selectedIndex].text+'</Network_Voice_Service_Type_8__c>'
       	   }
       	   else {
       		APIFieldList = '<Network_Voice_Service_Type_8__c>'+document.forms[0].TypeService_8[document.forms[0].TypeService_8.selectedIndex].text+'</Network_Voice_Service_Type_8__c>'  
       	   }
          }  
       	if (document.forms[0].ICAREComments.value == ''){
       	   if (APIFieldsToNull.length > 0){
       		   APIFieldsToNull = APIFieldsToNull + '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'
       	   }
       	   else {
       		   APIFieldsToNull = '<urn1:fieldsToNull>Remarks__c</urn1:fieldsToNull>'  
       	   }
          }
          else {
       	   if (APIFieldList.length > 0) {
       	       APIFieldList = APIFieldList + '<Remarks__c>'+ encodeXml(document.forms[0].ICAREComments.value) +'</Remarks__c>'
       	   }
       	   else {
       		APIFieldList = '<Remarks__c>'+ encodeXml(document.forms[0].ICAREComments.value) +'</Remarks__c>' 
       	   }
          } 
           
          // because of SFDC setting on the Order Information Record the first call must be a query to see if there is a existing record.
           // if an existing record is found the ID field will be returned to be used in the Update call
          
          // UTable = 'Order_Information_Record__c'
           
 //          if (document.forms[0].SFDCTypeKey.value != "C") {
 //              UTable = 'Orders__c'
 //              UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Id FROM Orders__c WHERE '+UOppCase+' ='+ "'" + document.forms[0].SFDCOppKey.value + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'	   
 //          }
 //          else {
       		   ptloop = 'ptloop4';
       		   UTable = 'Order_Information_Record__c'
        	   UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Id FROM Order_Information_Record__c WHERE '+UOppCase+' ='+ "'" + document.forms[0].SFDCOppKey.value + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'	   
 //          }	   
    
           UAction = 'query'           
           processTable2Other()
           CreateUpdateHistoryOther(document.forms[0].SFDCOppKey.value, 'Query OIR', escape(histhttp))
           var enode = xmlHttp.documentElement; 
           var eitems = enode.getElementsByTagName("detail");
           if (eitems.length > 0){
		       if (getNodeValue2(enode,'sf:exceptionMessage','') != '') {
		    	   document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'sf:exceptionMessage','') 
		           document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'sf:exceptionCode','')
		           document.forms[0].errorsect.value = "SFDC Order Information Record Query"
		           rtn = getNodeValue2(enode,'sf:exceptionMessage','')
		           return;
               } // end if
           } // end if
           var eitems = enode.getElementsByTagName("queryResponse");
           if (getNodeValue2(enode,'sf:Id','') != "") {
        	   ptloop = 'ptloop5';
              UAction = 'update'
//              if (document.forms[0].SFDCTypeKey.value != "C") {
//            	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Orders__c"><urn1:Id>'+getNodeValue2(enode,'sf:Id','')+'</urn1:Id>'+APIFieldsToNull+APIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
//              }
//              else {
            	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:update><urn:sObjects xsi:type="urn1:Order_Information_Record__c"><urn1:Id>'+getNodeValue2(enode,'sf:Id','')+'</urn1:Id>'+APIFieldsToNull+APIFieldList+'</urn:sObjects></urn:update></soapenv:Body></soapenv:Envelope>'
//              }		  
              processTable2Other()
              CreateUpdateHistoryOther(document.forms[0].SFDCOppKey.value, 'Update OIR', escape(histhttp))
              var enode = xmlHttp.documentElement; 
              var eitems = enode.getElementsByTagName("errors");
              if (eitems.length > 0){
		          if (getNodeValue2(enode,'message','') != '') {
		        	  document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
		              document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
		              document.forms[0].errorsect.value = "SFDC Order Information Record Update"
		              rtn = getNodeValue2(enode,'message','')	  
		              return;
                  } // end if
              } // end if
          } // end if
          else {
        	  ptloop = 'ptloop6';
              UAction = 'create'
//              if (document.forms[0].SFDCTypeKey.value != "C") {
//            	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Orders__c"><urn1:'+UOppCase+'>'+document.forms[0].SFDCOppKey.value+'</urn1:'+UOppCase+'><RecordTypeId>012J00000004TiL</RecordTypeId>'+APIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
//             }
//              else {
            	  UData = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com" xmlns:urn1="urn:sobject.enterprise.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+UsessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:create><urn:sObjects xsi:type="urn1:Order_Information_Record__c"><urn1:'+UOppCase+'>'+document.forms[0].SFDCOppKey.value+'</urn1:'+UOppCase+'>'+APIFieldList+'</urn:sObjects></urn:create></soapenv:Body></soapenv:Envelope>'
//              }		  
              processTable2Other()
              CreateUpdateHistoryOther(document.forms[0].SFDCOppKey.value, 'Create OIR', escape(histhttp))
              var enode = xmlHttp.documentElement; 
              var eitems = enode.getElementsByTagName("errors");
              if (eitems.length > 0){
		          if (getNodeValue2(enode,'message','') != '') {
		              document.forms[0].SOAPErrorMessage.value = getNodeValue2(enode,'message','') 
		              document.forms[0].SOAPErrorField.value = getNodeValue2(enode,'statusCode','')
		              document.forms[0].errorsect.value = "SFDC Order Information Record Create"
		              rtn = getNodeValue2(enode,'message','')
		              return;
                  } // end if
              } // end if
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
	if (ptloop == 'ptloop1'){
		var resultXML = fnc_SSUProcessTable1("AgSFDCSOAPUpdate", BuildXMLVariables(), ptloop, UAction, UData, UsessId, usfdcurl, UTable, DeleteSPW)
	}
	else if (ptloop == 'ptloop2'){
		var SFDCOppKey = document.forms[0].SFDCOppKey.value;
		if (document.forms[0].SecCompany.value == 'LUMEN' || document.forms[0].SecCompany.value == "") {
			var LiveLinkURL = document.forms[0].LiveLinkURL.value
		}
		else if (document.forms[0].SecCompany.value == 'BRIGHTSPEED'){
			var LiveLinkURL = document.forms[0].LiveLinkURL_BS.value
		}
		var resultXML = fnc_SSUProcessTable2("AgSFDCSOAPUpdate", BuildXMLVariables(), ptloop, UAction, UData, UsessId, usfdcurl, UTable, SFDCOppKey, SPWUNID, LiveLinkURL)
	}
	else if (ptloop == 'ptloop3'){
		var SFDCOppKey = document.forms[0].SFDCOppKey.value;
		var resultXML = fnc_SSUProcessTable3("AgSFDCSOAPUpdate", BuildXMLVariables(), ptloop, UAction, UData, UsessId, usfdcurl, UTable, SFDCOppKey, aspWeb, status, centrex, CPE, voice, network, LD, HSI, ECI, winBack)
	}
	else if (ptloop == 'ptloop4'){
		var SFDCOppKey = document.forms[0].SFDCOppKey.value;
		var resultXML = fnc_SSUProcessTable4("AgSFDCSOAPUpdate", BuildXMLVariables(), ptloop, UAction, UData, UsessId, usfdcurl, UTable, UOppCase, SFDCOppKey)
	}
	else if (ptloop == 'ptloop5'){
		var evalue = getNodeValue2(enode,'sf:Id','')
		var resultXML = fnc_SSUProcessTable5("AgSFDCSOAPUpdate", BuildXMLVariables(), ptloop, UAction, UData, UsessId, usfdcurl, UTable, evalue, APIFieldsToNull, APIFieldList)
	}
	else if (ptloop == 'ptloop6'){
		var SFDCOppKey = document.forms[0].SFDCOppKey.value;
		var resultXML = fnc_SSUProcessTable6("AgSFDCSOAPUpdate", BuildXMLVariables(), ptloop, UAction, UData, UsessId, usfdcurl, UTable, UOppCase, SFDCOppKey, APIFieldList)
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

function fnc_SFDCSOAPUpdate(strAgentName, strXMLvariables, strptloop, strRequestAction, strRequestData) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strRequestData;
	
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

function fnc_SSUProcessTable1(strAgentName, strXMLvariables, strptloop, strRequestAction, strData, strUsessId, strusfdcurl, strUTable, strDeleteSPW) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strUTable="+strUTable+"&strDeleteSPW="+strDeleteSPW;
	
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
	
} //fnc_SSUProcessTable1

function fnc_SSUProcessTable2(strAgentName, strXMLvariables, strptloop, strRequestAction, strData, strUsessId, strusfdcurl, strUTable, strSFDCOppKey, strSPWUNID, strLiveLinkURL) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strUTable="+strUTable+"&strSFDCOppKey="+strSFDCOppKey+"&strSPWUNID="+strSPWUNID+"&strLiveLinkURL="+strLiveLinkURL;
	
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
	
} //fnc_SSUProcessTable2

function fnc_SSUProcessTable3(strAgentName, strXMLvariables, strptloop, strRequestAction, strData, strUsessId, strusfdcurl, strUTable, strSFDCOppKey, straspWeb, strstatus, strcentrex, strCPE, strvoice, strnetwork, strLD, strHSI, strECI, strwinBack)
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strUTable="+strUTable+"&strSFDCOppKey="+strSFDCOppKey+"&straspWeb="+straspWeb+"&strstatus"+strstatus+"&strcentrex="+strcentrex+"&strCPE="+strCPE+"&strvoice="+strvoice+"&strnetwork="+strnetwork+"&strLD="+strLD+"&strHSI="+strHSI+"&strECI="+strECI+"&strwinBack="+strwinBack;
	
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
	
} //fnc_SSUProcessTable3

function fnc_SSUProcessTable4(strAgentName, strXMLvariables, strptloop, strRequestAction, strData, strUsessId, strusfdcurl, strUTable, strUOppCase, strSFDCOppKey) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strUTable="+strUTable+"&strUOppCase="+strUOppCase+"&strSFDCOppKey="+strSFDCOppKey;
	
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
	
} //fnc_SSUProcessTable4

function fnc_SSUProcessTable5(strAgentName, strXMLvariables, strptloop, strRequestAction, strData, strUsessId, strusfdcurl, strUTable, strevalue, strAPIFieldsToNull, strAPIFieldList) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strUTable="+strUTable+"&strevalue="+strevalue+"&strAPIFieldsToNull="+strAPIFieldsToNull+"&strAPIFieldList="+strAPIFieldList;
	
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
	
} //fnc_SSUProcessTable5

function fnc_SSUProcessTable6(strAgentName, strXMLvariables, strptloop, strRequestAction, strData, strUsessId, strusfdcurl, strUTable, strUOppCase, strSFDCOppKey, strAPIFieldList) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strData+"&strUsessId="+strUsessId+"&strusfdcurl="+strusfdcurl+"&strUTable="+strUTable+"&strUOppCase="+strUOppCase+"&strSFDCOppKey="+strSFDCOppKey+"&strAPIFieldList="+strAPIFieldList;
	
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
} //fnc_SSUProcessTable6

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

function CreateUpdateHistory(XMLContract, XMLCallType, XMLReturned) {
		var xmlHttp3 = new ActiveXObject("MSXML2.XMLHTTP")
	//	var xmlHttp3 = fnc_createXMLHttpRequest();	   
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

function CreateUpdateHistoryOther(XMLContract, XMLCallType, XMLReturned) {
	xmlHttp3 = new Document();
	if (xmlHttp3==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
	if (DeleteSPW != " "){
		XMLContract = DeleteSPW
	}
	else {
		XMLContract = document.forms[0].SFDCOppKey.value;
	}
	if (ptloop == 'ptloopall'){
		XMLCallType = "UpdateLogin";
	}
	else if (ptloop == 'ptloop1'){
		XMLCallType = "Delete";
	}
	else if (ptloop == 'ptloop2'){
		XMLCallType = "UpdateOpportunity";
	}
	else if (ptloop == 'ptloop3'){
		XMLCallType = "Update Case";
	}
	else if (ptloop == 'ptloop4'){
		XMLCallType = "Query OIR";
	}
	else if (ptloop == 'ptloop5'){
		XMLCallType = "Update OIR";
	}
	else if (ptloop == 'ptloop6'){
		XMLCallType = "Create OIR";
	}
	XMLReturned = escape(histhttp);
	
	var resultXML = fnc_EditHistory("AgCreateEditHistory", BuildXMLVariables(), XMLContract, XMLCallType, XMLReturned)
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlHttpParser= new DOMParser();
		xmlHttp3= xmlHttpParser.parseFromString(resultXML, "text/html");
		return xmlHttp3;
	}
	else {
	//	alert("error")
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

function SPWOppKey()
{ 
  xmlHttpOK = fnc_createXMLHttpRequest();
  xmlHttpOK.open("GET", "/aspweb.nsf/XMLSFDCContractKey?ReadViewEntries&StartKey=" +document.forms[0].ASPContract.value + "&count=1", false);
  xmlHttpOK.send(null);
  var root = xmlHttpOK.responseXML;
  
  var entries = root.getElementsByTagName("entrydata");
  var SFDCID = entries[0].getElementsByTagName("text").item(0).firstChild.nodeValue
  if (SFDCID == document.forms[0].ASPContract.value) {
     SPWUNID = entries[1].getElementsByTagName("text").item(0).firstChild.nodeValue
  }// end if             
}	
