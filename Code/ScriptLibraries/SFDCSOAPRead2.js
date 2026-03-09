  var rtn_len;
  var xmlDoc;
  var si;
  var data;
  var rtn = '';
  var frtn;
  var temp;
  var root;
  var address = new Array;
  var Complex = '';
  var ComplexFound = '';
  var ContractualFound = '';
  var NVCounter = 0;
  var MDES = '';
  var ownerid;
  var campaignid;
  var SiteKey;
  var NSCKey;
  var CCKey; 
  var xmlHttp;
  var histhttp;
  var xmlHttpOB;
  var default_val;
  var q = 1;
  var z = 1;
  var SFDCErrorType;
  var SFDCErrorMessage = '';
  var Tier;
  var ptloop;
  var sessId;
  var sfdcurl;
  var QuoteID;
  var PriceBookID;
  var Product2ID;
  var RateElementID;
  var QuoteLineID;
  var ownerid;
  var LUKey;
  var campaignid;
  var SiteKey;
  var serviceAddress;
     
  // Creating the CPE Opject and initilizing to blanks
  
  var CPEObj = new Object();   // Create the object
      CPEObj.Quote = ''; 
      CPEObj.TypePurchase = ''; 
      CPEObj.ShipTo = ''; 
      CPEObj.ShipToAddress = ''; 
      CPEObj.ShipToCity = ''; 
      CPEObj.ShipToState = ''; 
      CPEObj.ShipToZip = ''; 
      CPEObj.Labor = ''; 
      CPEObj.SubContractor = ''; 
      CPEObj.EquipOnQuote = 0; 
      CPEObj.PCT = ''; 
      CPEObj.RemoveOldSystem = ''; 
      CPEObj.MatReqDate = ''; 
      CPEObj.Nortel = ''; 
      CPEObj.SpecOrdering = ''; 
      CPEObj.SpecShipping = ''; 
      CPEObj.SpecInstallation = ''; 
	  
 var CenturionObj = new Object();
	 CenturionObj.Quote = '';
	 CenturionObj.Agreement = '';
	 CenturionObj.PlanType = '';
	 CenturionObj.BillingFreq = '';
	 CenturionObj.Term = '';
	 CenturionObj.MonthlyAmt = 0;
	 CenturionObj.MultiAddr = '';
	 CenturionObj.CancelExist = '';
	 CenturionObj.NIBSExist = '';
	 CenturionObj.OriContract = '';
	 CenturionObj.MultiDesc = '';
	 CenturionObj.Desc = '';

 // the rows contain fields in the following order
 // ServiceType, Quote,	ContractType, Term,	ServiceDesc MRR, OTC, MDES 
 var NetworkVoice = new Array(9);
 NetworkVoice[0] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[1] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[2] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[3] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[4] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[5] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[6] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[7] = ['','','',0,'',0.00,0.00,''];
 NetworkVoice[8] = ['','','',0,'',0.00,0.00,'']; 
 
var AcctNBR;
var OppNBR;
//var sfdcurl = "https://ctl.my.salesforce.com/services/Soap/c/29.0";
//var host = "ctl.my.salesforce.com";
var sfdcurl = "https://lumn.my.salesforce.com/services/Soap/c/52.0";
var host = "lumn.my.salesforce.com";
var signonid = "sfdc.interface@centurylink.com.ctl";
var sfdcpswd = "SFDCapi2014DWqAUqTuAIp2RM25ZEHUHJyQ";
var action;
var Data;
var QXGEncoded;

function ReadSFDCObjects(){
	   debugger
	   
	   	   document.forms[0].SFDCErrorFound.value = ''
		   document.forms[0].ProductCategory[0].checked = false
		   document.forms[0].ProductCategory[1].checked = false
		   document.forms[0].ProductCategory[2].checked = false
		   document.forms[0].ProductCategory[3].checked = false	   
	   //QXGEncoded = Base64.encode(document.forms[0].QXG.value)
		if (document.forms[0].Server_Name.value.toUpperCase() == 'KCLISD01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWPROD' || document.forms[0].Server_Name.value.toUpperCase() == 'KCLISDTEST01' || document.forms[0].Server_Name.value.toUpperCase() == 'SPWTEST') {
           sfdcurl = "https://test.salesforce.com/services/Soap/c/52.0";
           host = "test.salesforce.com";
        //   signonid = "sfdc.interface@centurylink.com.ctl.e2e";
           signonid = "sfdc.interface@centurylink.com.ctl.itv1";
       }
       
       AcctNBR = document.forms[0].SFDCKey.value
       OppNBR = document.forms[0].SFDCOppKey.value
       
       action = "login"
       Data = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><login xmlns="urn:enterprise.soap.sforce.com"><username>'+ signonid +'</username><password>'+ sfdcpswd +'</password></login></soap:Body></soap:Envelope>'

       loginSFDC() 
       
		info = '(' + document.forms[0].CustName.value + '_' + document.forms[0].CustAddress.value + '_' + document.forms[0].ASPContract.value + '_<b>' 
		if(document.forms[0].SimpleOrder.value == "") {
		   document.getElementById("custinfo").innerHTML = 'Customer Information - ' + info + 'Complex Order</b>)';
		   document.getElementById("addinfo").innerHTML = 'Additional Info - ' + info + 'Complex Order</b>)';
		   document.getElementById("CPEinfo").innerHTML = 'CPE - ' + info + 'Complex Order</b>)';
		   document.getElementById("centinfo").innerHTML = 'Centurion - ' + info + 'Complex Order</b>)';
		   document.getElementById("voiceinfo").innerHTML = 'Network/Voice - ' + info + 'Complex Order</b>)';
		   document.getElementById("ldinfo").innerHTML = 'Long Distance - ' + info + 'Complex Order</b>)';
		   document.getElementById("orderinfo").innerHTML = 'Order Info - ' + info + 'Complex Order</b>)';
		   document.getElementById("workinfo").innerHTML = 'Order Workflow - ' + info + 'Complex Order</b>)';
		   document.getElementById("docsinfo").innerHTML = 'Documents - ' + info + 'Complex Order</b>)'
		}
		else {   
		   document.getElementById("custinfo").innerHTML = 'Customer Information - ' + info + 'Simple Order</b>)';
		   document.getElementById("addinfo").innerHTML = 'Additional Info - ' + info + 'Simple Order</b>)';
		   document.getElementById("CPEinfo").innerHTML = 'CPE - ' + info + 'Simple Order</b>)';
		   document.getElementById("centinfo").innerHTML = 'Centurion - ' + info + 'Simple Order</b>)';
		   document.getElementById("voiceinfo").innerHTML = 'Network/Voice - ' + info + 'Simple Order</b>)';
		   document.getElementById("ldinfo").innerHTML = 'Long Distance - ' + info + 'Simple Order</b>)';
		   document.getElementById("workinfo").innerHTML = 'Order Workflow - ' + info + 'Simple Order</b>)';
		   document.getElementById("orderinfo").innerHTML = 'Order Info - ' + info + 'Simple Order</b>)';
		   document.getElementById("docsinfo").innerHTML = 'Documents - ' + info + 'Simple Order</b>)'
        }
       
		//document.getElementById("SFDCError").innerHTML = callError
        if (SFDCErrorType == "Fatal") {
        	document.getElementById("loading").className = "loading-invisible";  
        	showDialog('SFDC Fatal Error','<b>SPW Contract package was not saved.</b><br><br>  The following fatal error occured while accessing Salesforce.com <br><br>'+ SFDCErrorMessage + '<br><br> Contact your SPW administrator','error','N','N','Y')
        }
        else {
        	if (SFDCErrorType == "Warning") {
        		document.getElementById("loading").className = "loading-invisible";  
               	showDialog('SFDC Warning Message','SPW Contract package is incomplete, but can be saved.<br><br> The following error occured while accessing Salesforce.com <br><br>'+ SFDCErrorMessage + '<br><br> Report this error to your SPW administrator','warning','N','N','Y')
            }
        	else {
        		showDialog('SFDC Success Message','All information successfully pulled from SFDC','success','N','N','N',2)
        	}
        }	    
}

function loginSFDC() {
	ptloop = 'ptloop1';
	if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
		processTable()
//	     CreateEditHistory(OppNBR, 'Login', escape(xmlHttp.responseXML.xml))
	     var node = xmlHttp.responseXML.documentElement; 
	     var eitems = node.getElementsByTagName("detail");
	     if (eitems.length > 0){
	         if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
	             SFDCErrorMessage = 'Login: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
	             document.forms[0].SFDCErrorFound.value = '1'
	             SFDCErrorType = "Fatal"
	             return;
	         }
	     }       
		 sessId = xmlHttp.responseXML.getElementsByTagName("sessionId")[0].text
		 sfdcurl = xmlHttp.responseXML.getElementsByTagName("serverUrl")[0].text
	}
	else {
     processTableOther()

//     CreateEditHistory(OppNBR, 'Login', escape(xmlHttp.responseXML.xml))
     var node = xmlHttp.documentElement; 
     var eitems = node.getElementsByTagName("detail");
     if (eitems.length > 0){
         if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
             SFDCErrorMessage = 'Login: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
             document.forms[0].SFDCErrorFound.value = '1'
             SFDCErrorType = "Fatal"
             return;
         }
     }       
	 sessId = node.getElementsByTagName("sessionId")[0].textContent;
	 sfdcurl = node.getElementsByTagName("serverUrl")[0].textContent;
	}
	
     processAcct()
} // end function

function processAcct(){
	debugger
	 ptloop = 'ptloop2';
     Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>OwnerId, BillingStreet, BillingCity, BillingState, BillingPostalCode, Credit_Class__c, Name, Phone, Industry, ShippingStreet, ShippingCity, ShippingState, ShippingPostalCode, Secure_Company__c</fieldList><sObjectType>Account</sObjectType><ids>'+AcctNBR+'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
     action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	 
       processTable()
//       CreateEditHistory(OppNBR, 'Account', escape(xmlHttp.responseXML.xml))
       var node = xmlHttp.responseXML.documentElement; 
       var eitems = node.getElementsByTagName("detail");
       if (eitems.length > 0){
  	     if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
               SFDCErrorMessage = 'Account: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
               document.forms[0].SFDCErrorFound.value = '1'
               SFDCErrorType = "Fatal"
               return;
           }
       }
   }
   else {
     processTableOther()
//     CreateEditHistory(OppNBR, 'Account', escape(xmlHttp.responseXML.xml))
     var node = xmlHttp.documentElement; 
     var eitems = node.getElementsByTagName("detail");
     if (eitems.length > 0){
	     if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
             SFDCErrorMessage = 'Account: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
             document.forms[0].SFDCErrorFound.value = '1'
             SFDCErrorType = "Fatal"
             return;
         }
     }
   }
	 var items = node.getElementsByTagName("retrieveResponse");
	 //MDES = getNodeValue(items[0],'sf:MDES__c','') // Issue 1396
	 //alert(items[0]);
     document.forms[0].CustName.value = getNodeValue(items[0],'sf:Name',' ')
     document.forms[0].ContractName.value = getNodeValue(items[0],'sf:Name',' ')
	 document.forms[0].CPEShipTo.value = getNodeValue(items[0],'sf:Name',' ')
     document.forms[0].CustAddress.value =  getNodeValue(items[0],'sf:BillingStreet',' ')
     document.forms[0].CustCity.value =  getNodeValue(items[0],'sf:BillingCity',' ')
     document.forms[0].CustState.value =  getNodeValue(items[0],'sf:BillingState',' ')
     document.forms[0].CustZip.value =  getNodeValue(items[0],'sf:BillingPostalCode',' ')
     document.forms[0].CustPhone.value = getNodeValue(items[0],'sf:Phone',' ')
    // document.forms[0].CustCounty.value = getNodeValue(items[0],'sf:County__c',' ') // Issue 4205
    // document.forms[0].BillingName.value = getNodeValue(items[0],'sf:Billing_Name__c',' ') // Issue 1396
     document.forms[0].BillingAddress.value =  getNodeValue(items[0],'sf:BillingStreet',' ')
     document.forms[0].BillingCity.value =  getNodeValue(items[0],'sf:BillingCity',' ')
     document.forms[0].BillingState.value =  getNodeValue(items[0],'sf:BillingState',' ')
     document.forms[0].BillingZip.value =  getNodeValue(items[0],'sf:BillingPostalCode',' ')
     document.forms[0].SecCompany.value =  getNodeValue(items[0],'sf:Secure_Company__c',' ')  
     // document.forms[0].BillingPhone.value = getNodeValue(items[0],'sf:Bill_Phone__c',' ') // Issue 1396
     document.forms[0].SFDCAccount.value = document.forms[0].SFDCKey.value
     document.forms[0].Industry.value = getNodeValue(items[0],'sf:Industry',' ')
     str = document.forms[0].Industry.value
     if (str.startsWith('Government')) {
	     document.forms[0].GovContract[0].checked = true
         document.forms[0].GovContract[1].checked = false
	 }
     document.forms[0].OriIndustry.value = document.forms[0].Industry.value
     document.forms[0].CPEShipToAddress.value = getNodeValue(items[0],'sf:ShippingStreet',' ')
	 document.forms[0].CPEShipToCity.value = getNodeValue(items[0],'sf:ShippingCity',' ')
	 document.forms[0].CPEShipToState.value = getNodeValue(items[0],'sf:ShippingState',' ')
	 document.forms[0].CPEShipToZip.value = getNodeValue(items[0],'sf:ShippingPostalCode',' ')
	 if (document.forms[0].SFDCTypeKey.value != "C") {
	     processOpp()
	 }	
	 else {
	     processCase()
	}
    if (SFDCErrorType == "Fatal") {
    	return
    } 
	processUser()
	document.forms[0].NSCTeamingRep.value = ""
	//processNSCUser(NSCKey)
	processNSCUser(CCKey)	
	if (campaignid != ' ' && campaignid != ''){
	    processCampaign()
	}
    processSiteContact()
} // end function

function processOpp(){
	ptloop = 'ptloop3';
    Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Expected_Turn_Up_Date__c, ASP_Site_Contact__c, campaignid, Contract_Account_Owner_Override__c, Contract_Account_Owner_Phone_Override__c, Billing_Account_Number__c, Custom_Contract_Number__c, cc_for_spw_email__c, Owner_Manager_Email__c, SPW_Edit__c, Target_GM__c, OwnerId, Opportunity_Source__c, Name, Opportunity_Shipping_Address_Options__c, Opportunity_Billing_Address_Options__c, Option_C__c, Contracting_Entities__c, Secure_Company__c</fieldList><sObjectType>Opportunity</sObjectType><ids>'+OppNBR+'</ids></retrieve></soapenv:Body></soapenv:Envelope>'    
    action = 'retrieve'
   if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
	   processTable()
	   //   CreateEditHistory(OppNBR, 'Opportunity', escape(xmlHttp.responseXML.xml))
	      //alert(xmlHttp.responseXML.xml)
	      var node = xmlHttp.responseXML.documentElement; 
	      var eitems = node.getElementsByTagName("detail");
	      if (eitems.length > 0){
	  	    if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
	               SFDCErrorMessage = 'Opportunity: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
	               document.forms[0].SFDCErrorFound.value = '1'
	               SFDCErrorType = "Fatal"
	               return;
	          }
	      }
   }
   else {
	   processTableOther()
 //   CreateEditHistory(OppNBR, 'Opportunity', escape(xmlHttp.responseXML.xml))
    //alert(xmlHttp.responseXML.xml)
    var node = xmlHttp.documentElement; 
    var eitems = node.getElementsByTagName("detail");
    if (eitems.length > 0){
	    if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
             SFDCErrorMessage = 'Opportunity: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
             document.forms[0].SFDCErrorFound.value = '1'
             SFDCErrorType = "Fatal"
             return;
        }
    }
   }
	var items = node.getElementsByTagName("retrieveResponse");
	//document.forms[0].SPWEdit.value = getNodeValue(items[0],'sf:SPW_Edit__c','Read-only')
	// set to Read-only per Brian Limings request 01/20/2014
	document.forms[0].SPWEdit.value = 'Read-only'	
	document.forms[0].Option_C.value = getNodeValue(items[0],'sf:Option_C__c','')	
	document.forms[0].ContractingEntities.value = getNodeValue(items[0],'sf:Contracting_Entities__c','')	
	document.forms[0].SFDCOppKey.value = OppNBR
	document.forms[0].BillingAccount.value = getNodeValue(items[0],'sf:Billing_Account_Number__c','')
	document.forms[0].SecCompany.value =  getNodeValue(items[0],'sf:Secure_Company__c',' ')
	var vkey = getNodeValue(items[0],'sf:ASP_Site_Contact__c',' ')
	var now = new Date();
	//temp = getNodeValue(items[0],'sf:Contract_Start_Date__c',' ')
	//if (temp == ' ') {
	    document.forms[0].ContractDate.value = formatDate(now, "MM/dd/yyyy")
	//else {
	//    var tempdate = new Date(temp.substring(0,4)+"/"+ temp.substring(5,7)+"/"+ temp.substring(8,10)) 
	//	document.forms[0].ContractDate.value = formatDate(tempdate,"MM/dd/yyyy")
	//}
	var now = new Date();
	temp = getNodeValue(items[0],'sf:Expected_Turn_Up_Date__c',' ')
	if (temp == ' ') {
	    document.forms[0].ReqDueDate.value = temp}
	else {
	     var tempdate = new Date(temp.substring(0,4)+"/"+ temp.substring(5,7)+"/"+ temp.substring(8,10)) 
	     document.forms[0].ReqDueDate.value = formatDate(tempdate, "MM/dd/yyyy")
	}
	temp = getNodeValue(items[0],'sf:Opportunity_Source__c',' ')
	//if (temp == "Orlando CLEC") {
	    for (i = 0; i <= document.forms[0].OppSource.length-1; i++) {
	         if (document.forms[0].OppSource[i].text == temp) {
	             document.forms[0].OppSource.selectedIndex = i;
			     i = 999;
			 }// end if
		}// end for	
    //}// end if
    
    document.forms[0].AccountOwnerOverride.value = getNodeValue(items[0],'sf:Contract_Account_Owner_Override__c','')
	document.forms[0].AccountOwnerPhoneOverride.value = getNodeValue(items[0],'sf:Contract_Account_Owner_Phone_Override__c','')
    campaignid = getNodeValue(items[0],'sf:CampaignId',' ')
	ownerid = getNodeValue(items[0],'sf:OwnerId',' ')
	temp = getNodeValue(items[0],'sf:Name','')

	if (temp.indexOf("-") == -1){
		document.forms[0].OppName.value = temp}
	else {
		document.forms[0].OppName.value = temp.substring(temp.indexOf("-")+1)
	}
	//document.forms[0].OppName.value = temp.substring(temp.indexOf("- ")+2)
	document.forms[0].SalesManagerEmail.value = getNodeValue(items[0],'sf:Owner_Manager_Email__c','')  
	SiteKey = getNodeValue(items[0],'sf:ASP_Site_Contact__c','')
	//NSCKey = getNodeValue(items[0],'sf:NSC_Teaming_Rep__c','')
	CCKey = getNodeValue(items[0],'sf:cc_for_SPW_email__c','')
	
	// Generate a Customer Contract Number if one is not passed from SFDC
	SFDCContract = getNodeValue(items[0],'sf:Custom_Contract_Number__c',' ')
	if (SFDCContract == " ") {
//		document.forms[0].SFDCErrorFound.value = 'Opportunity: Custom Contract Number is blank, SPW Contract package can not be created'
//        SFDCErrorType = "Fatal"
//        return	
		var currentTime = new Date()
		RNumber = Math.floor(Math.random()*90000000) + 10000000
		CNumber = (currentTime.getFullYear() + '').substring(2,4)+ "13" + RNumber.toString();
		document.forms[0].ASPContract.value = CNumber
	}
	else {
		document.forms[0].ASPContract.value = SFDCContract	
	}
	
	ProcessSPR()	
	// Override Billing from Opportunity
	temp = getNodeValue(items[0],'sf:Opportunity_Billing_Address_Options__c',' ')
	if (temp != " " ) {
	    OverrideBilling(temp)
   
		if (address[0] == 'Yes') {
			document.forms[0].BillingName.value =  temp
			document.forms[0].BillingAddress.value =  address[1]
			document.forms[0].BillingCity.value =  address[2]
			document.forms[0].BillingState.value =  address[3]
			document.forms[0].BillingZip.value =  address[4]
		} //End If
	} //End If
	// Override Shipping from Opportunity
	temp = getNodeValue(items[0], 'sf:Opportunity_Shipping_Address_Options__c',' ')
	if (temp != " " ) {
		OverrideBilling(temp)
		if (address[0] == 'Yes') {
			document.forms[0].CPEShipTo.value =  temp
			document.forms[0].CPEShipToAddress.value =  address[1]
			document.forms[0].CPEShipToCity.value =  address[2]
			document.forms[0].CPEShipToState.value =  address[3]
			document.forms[0].CPEShipToZip.value =  address[4]
		} //End If
	} //End If
	if (document.forms[0].SPWEdit.value == "Read-only") {
		document.forms[0].ProductCategory[0].checked = false
		document.forms[0].ProductCategory[1].checked = false
		ProcessQuote()
	} //End If
} // end function


function ProcessSPR() {
	ptloop = 'ptloop4';
	Data = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+sessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Id, POM__c FROM DM__c WHERE DM_Opportunity_ID__c =' + "'" + OppNBR + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'
    action = 'query'
//    Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Status__c, Account_Legal_Name__c</fieldList><sObjectType>SFDC_SPA_Request__c</sObjectType><ids>'+ OppNBR+'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
//    action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
//      CreateEditHistory(OppNBR, 'SPR', escape(xmlHttp.responseXML.xml))
      var node = xmlHttp.responseXML.documentElement; 
      var eitems = node.getElementsByTagName("detail");
      if (eitems.length > 0){
  		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
              SFDCErrorMessage = 'Special Pricing: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
              SFDCErrorType = "Warning"
              return;
          }
      } 
    }
    else {
    processTableOther()
//    CreateEditHistory(OppNBR, 'SPR', escape(xmlHttp.responseXML.xml))
    var node = xmlHttp.documentElement; 
    var eitems = node.getElementsByTagName("detail");
    if (eitems.length > 0){
		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
            SFDCErrorMessage = 'Special Pricing: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
            SFDCErrorType = "Warning"
            return;
        }
    } 
   }
	var items = node.getElementsByTagName("queryResponse");
	temp = getNodeValue(items[0],'sf:POM__c',' ')
	if (temp == "Approved" || temp == "Qualified Approval") {
		document.forms[0].SPRApproval.value =  "Yes"
	}
	else {
		 document.forms[0].SPRApproval.value = "No"
	}
} // end function


function OverrideBilling(temp)
    { 
	  address = [];
     // xmlHttpOB = new ActiveXObject("Microsoft.XMLHTTP");
      xmlHttpOB = fnc_createXMLHttpRequest()
      xmlHttpOB.open("GET", "/aspweb.nsf/BillingShipping?ReadViewEntries&StartKey=" +temp+ "&count=1", false);
      xmlHttpOB.send(null);
      //alert(xmlHttpOB.responseXML.xml)
      var root = xmlHttpOB.responseXML;
      var entries = root.getElementsByTagName("entrydata");
      var billingID = entries[0].getElementsByTagName("text").item(0).firstChild.nodeValue
      if (billingID.toUpperCase() == temp.toUpperCase()) {
          address.push('Yes')
          x=entries[1].getElementsByTagName("text")[0];
          if (x.hasChildNodes()){ 
              address.push(entries[1].getElementsByTagName("text").item(0).firstChild.nodeValue)}
          else { address.push("")}
          x=entries[2].getElementsByTagName("text")[0];
          if (x.hasChildNodes()){ 
              address.push(entries[2].getElementsByTagName("text").item(0).firstChild.nodeValue)}
          else { address.push("")}
          x=entries[3].getElementsByTagName("text")[0];
          if (x.hasChildNodes()){ 
              address.push(entries[3].getElementsByTagName("text").item(0).firstChild.nodeValue)}
          else { address.push("")}
          x=entries[4].getElementsByTagName("text")[0];
          if (x.hasChildNodes()){ 
              address.push(entries[4].getElementsByTagName("text").item(0).firstChild.nodeValue)}
          else { address.push("")}
	      return
      }// end if             
}	


function ProcessQuote() {
	ptloop = 'ptloop5';
    Data = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+sessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Id, Sync_With_Opportunity__c, QuoteNumber FROM Quote WHERE OpportunityID=' + "'" + OppNBR + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'
    action = 'query'
    var csfrm = window.document.forms[0];
   if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
	   processTable() 
//  	CreateEditHistory(OppNBR, 'Quote', escape(xmlHttp.responseXML.xml))
	   var node = xmlHttp.responseXML.documentElement; 
	   var items = node.getElementsByTagName("detail");
	   if (items.length > 0) {
		   errorcode = getNodeValue(items[0],'sf:exceptionCode','')
		   errormsg =  getNodeValue(items[0],'sf:exceptionMessage','')
		   if (errorcode != "") {
			   SFDCErrorMessage = 'Quote: ' + errormsg
			   SFDCErrorType = "Warning"
				return;
		   }
	   } 
   }
   else {
	   processTableOther();
    //	CreateEditHistory(OppNBR, 'Quote', escape(xmlHttp.responseXML.xml))
	   var node = xmlHttp.documentElement; 
	   var items = node.getElementsByTagName("detail");
	   if (items.length > 0) {
		   errorcode = getNodeValue(items[0],'sf:exceptionCode','');
		   errormsg =  getNodeValue(items[0],'sf:exceptionMessage','');
		   if (errorcode != "") {
			   SFDCErrorMessage = 'Quote: ' + errormsg;
			   SFDCErrorType = "Warning";
			   return;
		   }
	   }
   }
    
    var qitems = node.getElementsByTagName("records");
	for(var q = 0; q <= qitems.length-1; ++q) {
		temp = getNodeValue(qitems[q],'sf:Sync_with_Opportunity__c','False');
		if (temp == "true") {
			QuoteNumber = getNodeValue(qitems[q],'sf:QuoteNumber',' ');
			QuoteID = getNodeValue(qitems[q],'sf:Id',' ');
            ProcessQuoteLineItem();
			document.forms[0].TotalLineItems.value = document.forms[0].TotalLineItems.value + queryResultSize;
		} // end if
	} //end for	
    if (document.forms[0].ProductCategory[0].checked == true) { 
		document.forms[0].CPEQuote.value = CPEObj.Quote;
	    document.forms[0].CPEDQuote.value = CPEObj.Quote;
	    document.forms[0].CPETypePurchase.value = CPEObj.TypePurchase;
		for (s=0; s < document.forms[0].CPETypePurchase.options.length-1; s++) {
		     if (document.forms[0].CPETypePurchase.options[s].text == CPEObj.TypePurchase) {
			     document.forms[0].CPETypePurchase.selectedIndex = s;
		     }// end if
	    } // end for
	    document.forms[0].CPEEquipOnQuote.value = CPEObj.EquipOnQuote;
	}// end if
	else {
		  document.forms[0].CPEQuote.value = '';
	      document.forms[0].CPEDQuote.value = '';
	      document.forms[0].CPETypePurchase.selectedIndex = 0;
	      document.forms[0].CPEEquipOnQuote.value = '';
	} // end else
	if (document.forms[0].ProductCategory[1].checked == true) {
		document.forms[0].CenturionQuote.value = CenturionObj.Quote;
	    document.forms[0].CenturionDQuote.value = CenturionObj.Quote;
		for (s=0; s < document.forms[0].CenturionAgreement.options.length-1; s++) {
		     if (document.forms[0].CenturionAgreement.options[s].text == CenturionObj.Agreement) {
			     document.forms[0].CenturionAgreement.selectedIndex = s;
		     }//end if
	    }// end for
	    document.forms[0].CenturionTerm.value = CenturionObj.Term;
	    document.forms[0].CenturionMonthlyAmt.value = CenturionObj.MonthlyAmt; 
	}// end if
	else {
		 document.forms[0].CenturionQuote.value = '';
	     document.forms[0].CenturionDQuote.value = '';
	     document.forms[0].CenturionAgreement.selectedIndex = 0;
	     document.forms[0].CenturionTerm.value = '';
	     document.forms[0].CenturionMonthlyAmt.value = ''; 
	}// end if	
    if (document.forms[0].ProductCategory[2].checked == true) {
//	    if (Quoted.toUpperCase() == "ALL QUOTED") {
//			document.forms[0].ContractQuoted[0].checked = true}
//	    if (Quoted.toUpperCase() == "ALL NON-QUOTED") {
//			document.forms[0].ContractQuoted[1].checked = true}				 
		for (m = 1; m <= 8; m++) {
			 for (c = 0; c <= document.forms[0].TypeService_1.options.length-1; c++) {
				  // if (document.getElementById('TypeService_'+m).options[c].text == NetworkVoice[m][0]) {
			        //  	  document.getElementById('TypeService_'+m).selectedIndex = c;
			       if (csfrm["TypeService_"+m].options[c].text == NetworkVoice[m][0]) {
			    	   csfrm["TypeService_"+m].selectedIndex = c;
				  	  break;
		          } // end if
			 } // end for
             //document.getElementById('Quote_'+m).value = NetworkVoice[m][1];
             //document.getElementById('NVQuote_'+m).value = NetworkVoice[m][1];
			 csfrm["Quote_"+m].value = NetworkVoice[m][1];
			 csfrm["NVQuote_"+m].value = NetworkVoice[m][1];
			 for (c = 0; c <= document.forms[0].TSContractType_1.options.length-1; c++) {
			      //if (document.getElementById('TSContractType_'+m).options[c].text == NetworkVoice[m][2]) {
			        //  document.getElementById('TSContractType_'+m).selectedIndex = c;
			      if (csfrm["TSContractType_"+m].options[c].text == NetworkVoice[m][2]) {
			    	  csfrm["TSContractType_"+m].selectedIndex = c;
				     break;
		          } // end if
			 } // end for
             //document.getElementById('TSTerm_'+m).value = NetworkVoice[m][3];
			 csfrm["TSTerm_"+m].value = NetworkVoice[m][3];
			 for (c = 0; c <= document.forms[0].TSSVCDesc_1.options.length-1; c++) {
				 // if (document.getElementById('TSSVCDesc_'+m).options[c].text == NetworkVoice[m][4]) {
			       //   document.getElementById('TSSVCDesc_'+m).selectedIndex = c;
			      if (csfrm["TSSVCDesc_"+m].options[c].text == NetworkVoice[m][4]) {
			    	  csfrm["TSSVCDesc_"+m].selectedIndex = c;
					 break;
		           } // end if
			} // end for
            //document.getElementById('TSMRR_'+m).value = NetworkVoice[m][5];
            //document.getElementById('TSOTC_'+m).value = NetworkVoice[m][6];
            //document.getElementById('MDES_'+m).value = NetworkVoice[m][7];
            
            csfrm["TSMRR_"+m].value = NetworkVoice[m][5];
            csfrm["TSOTC_"+m].value = NetworkVoice[m][6];
            csfrm["MDES_"+m].value = NetworkVoice[m][7];
	    } // end for
	}// end if
	else {
         for (m = 1; m <= 8; m++) {
			 // document.getElementById('TypeService_'+m).selectedIndex = 0;
			  //document.getElementById('Quote_'+m).value = '';
              //document.getElementById('NVQuote_'+m).value = '';
              //document.getElementById('TSTerm_'+m).value = '';
			  //document.getElementById('TSContractType_'+m).selectedIndex = 0;
			  //document.getElementById('TSSVCDesc_'+m).selectedIndex = 0;
              //document.getElementById('TSMRR_'+m).value = '';
              //document.getElementById('TSOTC_'+m).value = '';
			  //document.getElementById('TSOTC_'+m).value = '';
			  
			  csfrm["TypeService_"+m].selectedIndex = 0;
			  csfrm["Quote_"+m].value = "";
			  csfrm["NVQuote_"+m].value = "";
			  csfrm["TSTerm_"+m].value = "";
			  csfrm["TSContractType_"+m].selectedIndex = 0;
			  csfrm["TSSVCDesc_"+m].selectedIndex = 0;
			  csfrm["TSMRR_"+m].value = "";
			  csfrm["TSOTC_"+m].value = "";
			  csfrm["TSOTC_"+m].value = "";
		 } // end for
	} // end else
} // end function

function ProcessQuoteLineItem() {
	ptloop = 'ptloop6';
	queryResultSize = 0
    Data = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+sessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT OTC_Total__c, Service_Location__c, QuoteID, Complex__c, LineNumber, MRR__c, NRR__c, OTC__c, MRR_Total__c, NRR_Total__c, Pricing_Type_Detail__c, ID, PricebookEntryId, SPT_Quote_Number__c, Quantity, Quote_Type__c, Term_Name__c, Product_Group__c FROM QuoteLineItem WHERE QuoteID=' + "'" + QuoteID + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'
    //  OTC_Total__C
    action = 'query'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
        CreateEditHistory(OppNBR, 'QuoteLineItem', escape(xmlHttp.responseXML.xml))
        var node = xmlHttp.responseXML.documentElement; 
        var items = node.getElementsByTagName("detail");
    	if (items.length > 0) {
    		errorcode = getNodeValue(items[0],'sf:exceptionCode','')
    		errormsg =  getNodeValue(items[0],'sf:exceptionMessage','')
    		if (errorcode != "") {
    			SFDCErrorMessage = 'QuoteLineItem: ' + errormsg
    			SFDCErrorType = "Warning"
    			return	
         	} // End IF
    	} // End if	
    }
    else {
    	processTableOther()
    	CreateEditHistoryOther(OppNBR, 'QuoteLineItem', escape(histhttp))
    	var node = xmlHttp.documentElement; 
    	var items = node.getElementsByTagName("detail");
    	if (items.length > 0) {
    		errorcode = getNodeValue(items[0],'sf:exceptionCode','')
    		errormsg =  getNodeValue(items[0],'sf:exceptionMessage','')
    		if (errorcode != "") {
    			SFDCErrorMessage = 'QuoteLineItem: ' + errormsg
    			SFDCErrorType = "Warning"
    			return	
    		} // End IF
    	} // End if	 
    }
	
    items = node.getElementsByTagName("records");
    queryResultSize = items.length
    for (p = 0; p <= items.length-1; p++) {
    	 //alert(xmlHttp.responseXML.xml)
     	 serviceAddress = getNodeValue(items[p],'sf:Service_Location__c','')
    	 if (serviceAddress != "") {
    	     processServiceAddress(serviceAddress)
         }    
		 QuoteLineID = getNodeValue(items[p],'sf:Id','')
		 PriceBookID = getNodeValue(items[p],'sf:PricebookEntryId','')
		 Complex = getNodeValue(items[p],'sf:Complex__c','')
		 CLVP = getNodeValue(items[p],'sf:Product_Group__c','')
		 if (CLVP == "CLVP"){
			ProcessRateElement(QuoteLineID) 
			document.forms[0].Tier.value = Tier.substring(Tier.lastIndexOf("(")+1,Tier.lastIndexOf(")"));
			document.forms[0].MinReg.value = Tier.substring(Tier.lastIndexOf("(")+1,Tier.lastIndexOf("-"));
		 }
		 
   	     ProcessPriceBook(PriceBookID)
   	     if (SFDCErrorMessage != '') {
   	    	 return
   	     }
	     if (Contractual != '' && Complex != '') { // Process Contractual Complex
			 processComplexSkillset()
			 if (RouteProServ == "Yes") { 
  	  	  		 document.forms[0].MaintTitle.value = "Maintenance"
  	  	  		 document.forms[0].VSSTitle.value = "VSS"
  	  	  		 document.forms[0].VSS[0].checked = true
  	  	  		 document.forms[0].VSS[1].checked = false
			 } // end if
			 if (Complex.toUpperCase() == "NO") {
				 if (ContractualFound.toUpperCase() != "YES" ) { 
   				     document.forms[0].ApprovalSubmittedBy.value = document.forms[0].UName.value
  				     var now = new Date();
                     document.forms[0].ApprovalSubmittedDt.value = formatDate(now, "MM/dd/yyyy hh:mm a")
					 document.forms[0].ApprovedBy.value = "Simple Order Auto-Approved" 
					 document.forms[0].ApprovedDate.value = formatDate(now, "MM/dd/yyyy hh:mm a")
					 document.forms[0].ICAREEmail.value = "Send"
					 document.forms[0].Status.value = "Approved"
					 document.forms[0].ReturnToSales.value  = ""
					 document.forms[0].ReturnToSalesEmail.value = ""
					 document.forms[0].CaseType.value = "Product"
					 document.forms[0].SimpleOrder.value = "Simple Order"	
					 document.forms[0].ComplexReminder.value = "N" 
				 } // end if
				 else {
					   document.forms[0].ApprovalSubmittedBy.value = ''
					   document.forms[0].ApprovalSubmittedDt.value = ''
					   document.forms[0].ApprovedBy.value = ''
					   document.forms[0].ApprovedDate.value = ''
					   document.forms[0].ICAREEmail.value = ''
					   document.forms[0].Status.value = ''
					   document.forms[0].ReturnToSales.value = ''
					   document.forms[0].ReturnToSalesEmail.value = ''
					   document.forms[0].CaseType.value = ''
					   document.forms[0].SimpleOrder.value = ''
					   document.forms[0].ComplexReminder.value = ''
				 }// End else
			 } // End if complex = No
	         if (ComplexFound.toUpperCase() == 'YES') {
			     document.forms[0].ApprovalSubmittedBy.value = ''
			     document.forms[0].ApprovalSubmittedDt.value = ''
				 document.forms[0].ApprovedBy.value = ''
				 document.forms[0].ApprovedDate.value = ''
				 document.forms[0].ICAREEmail.value = ''
				 document.forms[0].Status.value = ''
				 document.forms[0].ReturnToSales.value = ''
				 document.forms[0].ReturnToSalesEmail.value = ''
				 document.forms[0].CaseType.value = ''
			     document.forms[0].SimpleOrder.value = ''
	         } //End ComplexFound
 		     if (Contractual.toUpperCase() == 'YES') { 
 	       	     if (Category.toUpperCase() == 'CPE') {
 	       	         if (Complex == 'Yes') { document.forms[0].GMRequired.value = "Y"}
					 document.forms[0].ProductCategory[0].checked = true
					 document.forms[0].PODTitle.value = "POD"
					 if (Quoted == "All Quoted") {
					   	 if (CPEObj.Quote == "") {
							 CPEObj.Quote = getNodeValue(items[p],'sf:SPT_Quote_Number__c','')
						 }// end if	
					 else {
						       CPEObj.Quote = CPEObj.Quote + ", " + getNodeValue(items[p],'sf:SPT_Quote_Number__c','')
					 } //End else
					 CPEObj.TypePurchase = "Standard"
					 CPEObj.EquipOnQuote = Number(parseFloat(CPEObj.EquipOnQuote) + parseFloat(getNodeValue(items[p],'sf:NRR__c','0'))).toFixed(2)
  			     } //End If
			 } // end if
             if (Category.toUpperCase() == 'CENTURION') {
            	 if (Complex == 'Yes') { document.forms[0].GMRequired.value = "Y"}
				 document.forms[0].ProductCategory[1].checked = true
				 document.forms[0].MaintTitle.value = "Maintenance"
				 document.forms[0].VSSTitle.value = "VSS"
  	  	  		 document.forms[0].VSS[0].checked = true
  	  	  		 document.forms[0].VSS[1].checked = false
				 if (Quoted.toUpperCase() == 'ALL QUOTED') {
					 if (CenturionObj.Quote == "") {
						 CenturionObj.Quote = getNodeValue(items[p],'sf:SPT_Quote_Number__c','')
					 }// end if	
				 else {
						CenturionObj.Quote = CenturionObj.Quote + ", " + getNodeValue(items[p],'sf:SPT_Quote_Number__c','')
				 } //End else
              } //End If
			  CenturionObj.Agreement = "Standard"
			  CenturionObj.MonthlyAmt = Number(parseFloat(CenturionObj.MonthlyAmt) + parseFloat(getNodeValue(items[p],'sf:MRR_Total__c','0'))).toFixed(2)
			  if (getNodeValue(items[p],'sf:Term_Name__c','0')== "Month to Month") {
				  CenturionObj.Term = 0;}
			  else {						   
			       CenturionObj.Term = parseFloat(getNodeValue(items[p],'sf:Term_Name__c','0'))
			  }
		  } //End If
          if (Category.toUpperCase() == "LD") {
			  document.forms[0].ProductCategory[3].checked = true
			  document.forms[0].PODTitle.value = "POD"
		  } //End If
          // the rows contain fields in the following order
          // ServiceType(0), Quote(1), ContractType(2), Term(3), MRR(4), OTC(5), MDES(6), ProductLine(7), TSReplace(8)
          // no longer pulled HotCut(9), Disconnect(10), SVCDesc(11), Expedite(12), ExpFeeWaived(13), ExpApproved(14), ServiceDesc(15) 
          if (Category.toUpperCase()== "NETWORK/VOICE") {
        	  document.forms[0].GMRequired.value = "N"
			  document.forms[0].PODTitle.value = "POD"
			  NVCounter = NVCounter + 1
			  if (Quoted.toUpperCase() == "ALL QUOTED") {
        		   document.forms[0].ContractQuoted[0].checked = true}
	          if (Quoted.toUpperCase() == "ALL NON-QUOTED") {
			       document.forms[0].ContractQuoted[1].checked = true}		
			  document.forms[0].ProductCategory[2].checked = true
			  if (getNodeValue(items[p],'sf:Product_Group__c','') == "") {
				  Product = "Other" & NVCounter
			  } // end if
			  else {
				   Product = getNodeValue(items[p],'sf:Product_Group__c','')
			  } // End else
              // loops thur table looking for ServiceType match to Product.  If found adds MRR and OTC to existing values
			  for (z = 1; z <= NetworkVoice.length-1; z++) {
				   NVFound="No"
	 			   if (NetworkVoice[z][0] == Product) {
	 				       if (Quoted.toUpperCase() == "ALL QUOTED" ) {
				      	       NetworkVoice[z][1] = NetworkVoice[z][1] + ", " + getNodeValue(items[p],'sf:SPT_Quote_Number__c','')
				    	   } //End If
	 				      if (Product != "CLVP") { 
	 				    	  NetworkVoice[z][5] += Number(parseFloat(getNodeValue(items[p],'sf:MRR_Total__c','0')).toFixed(2))
				    	      NetworkVoice[z][6] += Number(parseFloat(getNodeValue(items[p],'sf:OTC__c','0')).toFixed(2))
				    	      NVFound="Yes"
					          break
	 			          } 
	 				      else { 
	 				    	 NetworkVoice[z][5] += Number(parseFloat(getNodeValue(items[p],'sf:MRR_Total__c','0')).toFixed(2))
	 				    	  NVFound="Yes"
	 				          break		  
	 				      }
	 				    	  
				   } //End If
			   } // end For Loop 
               // if service type is not found in table the table row is built
			   if (NVFound == "No") {
			       for (q = 1; q <= NetworkVoice.length-1; q++) {
				        if (NetworkVoice[q][0]== "") {
						   ServiceType = Product 
						   Quote = '';
						   if (Quoted.toUpperCase() == "ALL QUOTED") {
						       Quote = getNodeValue(items[p],'sf:SPT_Quote_Number__c','')
						   } //End If
						   if (Product == "CLVP") {
							   ContractType = "CLVP " + parseFloat(getNodeValue(items[p],'sf:Term_Name__c','0'))
							   
						   }
						   else {
							   ContractType = "Standard"
						   }
						   
						   if (getNodeValue(items[p],'sf:Term_Name__c','0')== "Month to Month") {
						       Term = 0;}
						   else {						   
						       Term = parseFloat(getNodeValue(items[p],'sf:Term_Name__c','0'))}
						   
						   ServiceDesc = getNodeValue(items[p],'sf:Quote_Type__c','')
						   MRR = Number(parseFloat(getNodeValue(items[p],'sf:MRR_Total__c','0.00')).toFixed(2))
						   OTC = Number(parseFloat(getNodeValue(items[p],'sf:OTC__c','0.00')).toFixed(2))
						   xMDES = ""
						   NetworkVoice[q]=[ServiceType, Quote, ContractType, Term, ServiceDesc.toUpperCase(), MRR, OTC, xMDES];
						   break
     					   // ProductLine, TSReplace, HotCut, Disconnect, SVCDesc, Expedite, ExpFeeWaived, ExpApproved, ServiceDesc]);  
					   } // End if
	     		   } //end for loop
			   } //	End If
		 } // end of Network/Voice
	   }// end Contractual
     } // end Contractual Complex
   } // End Loop 
} // end function

function ProcessPriceBook(PriceBookID) {
	   ptloop = 'ptloop7';
       Data = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+sessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Product2ID FROM PriceBookEntry WHERE ID=' + "'" + PriceBookID + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'
       action = 'query'
       if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){   
    	   		processTable()
    	   //   CreateEditHistory(OppNBR, 'PriceBook', escape(xmlHttp.responseXML.xml))
    	        var node = xmlHttp.responseXML.documentElement; 
    	        var eitems = node.getElementsByTagName("detail");
    	        if (eitems.length > 0){
    	  		  if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    	                SFDCErrorMessage = 'Price Book: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    	    			  SFDCErrorType = "Warning"
    	                return;
    	            }// end if
    	        }// end if
       }
       else {
    	   processTableOther()
 //      CreateEditHistory(OppNBR, 'PriceBook', escape(xmlHttp.responseXML.xml))
    	   var node = xmlHttp.documentElement; 
    	   var eitems = node.getElementsByTagName("detail");
    	   if (eitems.length > 0){
    		   if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			   SFDCErrorMessage = 'Price Book: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			   SFDCErrorType = "Warning"
    			   return;
    		   }// end if
    	   }// end if
       }
       
      items = node.getElementsByTagName("records");
	  Product2ID = getNodeValue(items[0],'sf:Product2Id','')
	  ProcessProduct(Product2ID)
} // end function

function ProcessProduct(Product2ID) {
	ptloop = 'ptloop8';
    Data = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+sessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT ID, Complex__c, Skill_Set__c, Quoted__c, Contractual__c, Expedite_Available__c, Always_Custom__c, Route_to_ProServ__c, Category__c FROM Product2 WHERE ID=' + "'" + Product2ID + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'
    action = 'query'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
        CreateEditHistory(OppNBR, 'Product2', escape(xmlHttp.responseXML.xml))
        //alert(xmlHttp.responseXML.xml)
        var node = xmlHttp.responseXML.documentElement; 
        var eitems = node.getElementsByTagName("detail");
        if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
                SFDCErrorMessage = 'Product: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			SFDCErrorType = "Warning"
                return;
            }// end if
        }// end if
    }
    else {
    	processTableOther()
    	CreateEditHistoryOther(OppNBR, 'Product2', escape(histhttp))
    //	alert(xmlHttp.responseXML.xml)
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Product: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if 
    }
    
    pitems = node.getElementsByTagName("records");
	for(var w = 0; w <= pitems.length-1; ++w) {
		SkillSet = getNodeValue(pitems[w],'sf:Skill_Set__c','')
		if (getNodeValue(pitems[w],'sf:Quoted__c','No') == 'Yes') {
			Quoted = "All Quoted" 
		}// end if
		else {
			  Quoted = "All Non-Quoted" 
		}// end else	
		PContractual = getNodeValue(pitems[w],'sf:Contractual__c','')
		PComplex = getNodeValue(pitems[w],'sf:Complex__c','')
		if (Complex == "" || Complex.toUpperCase() == "YES" || CLVP == "CLVP") {
			Complex = PComplex
			Contractual = PContractual 
		}// end if
		else {
			  Complex = "No"
			  Contractual = "No" 
		}// end else
		if (Complex.toUpperCase() == "YES") {
			ComplexFound = "Yes"
		}// end if					
		if (Contractual == "Yes") {
			ContractualFound = "Yes"
		}// end if
		Expedite = getNodeValue(pitems[w],'sf:Expedite_Available__c','')
		AlwaysCustom = getNodeValue(pitems[w],'sf:Always_Custom__c','')
		RouteProServ = getNodeValue(pitems[w],'sf:Route_to_ProServ__c','')
		Category =  getNodeValue(pitems[w],'sf:Category__c','')
    }//	End For
} // end function
function ProcessRateElement(RateElementID) {
	ptloop = 'ptloop9';
	Tier = ""
    Data = '<?xml version="1.0" encoding="utf-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:enterprise.soap.sforce.com"><soapenv:Header><urn:SessionHeader><urn:sessionId>'+sessId+'</urn:sessionId></urn:SessionHeader></soapenv:Header><soapenv:Body><urn:query><urn:queryString>SELECT Name,ID FROM Rate_Element_Record__C WHERE QUOTE_LINE_ITEM__C =' + "'" + RateElementID + "'"+'</urn:queryString></urn:query></soapenv:Body></soapenv:Envelope>'
    action = 'query'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
//      CreateEditHistory(OppNBR, 'PriceBook', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.responseXML.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Rate Element: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
    }
    else {
    	processTableOther()
  //    CreateEditHistory(OppNBR, 'PriceBook', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Rate Element: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
   }
	
   items = node.getElementsByTagName("records");
   Tier = getNodeValue(items[0],'sf:Name','')
   
   
} // end function

function processComplexSkillset() {
	 debugger
 	   switch (SkillSet) {
 	  //case "Centrex":
		//   document.forms[0].SkillSet10.checked = true;
		  // break;
	   case "CPE":
		   document.forms[0].SkillSet1.checked = true;
           var sDate = new Date(2015, 01, 01, 0, 0, 0, 0); 
           var eDate = new Date(document.forms[0].date.value);
           if (eDate <= sDate) {
               document.forms[0].WarrTitle.value = "Warranty"
           }          

		   break;
	   case "Voice" :
		   document.forms[0].SkillSet2.checked = true;
		   break;
	   case "Network" :
		   document.forms[0].SkillSet3.checked = true;
		   break;
	   case "LD" :  
		   document.forms[0].SkillSet5.checked = true;
		   break;
	   case "HSI":
		   document.forms[0].SkillSet6.checked = true;
		   break;
	   case "ECI":
		   document.forms[0].SkillSet7.checked = true;
		   break;
	   case "Winback":
		   document.forms[0].SkillSet4.checked = true;
		   break;
	   case "VOIP":
		   document.forms[0].SkillSet8.checked = true;
		   break;
	   case "Centrex":
		   document.forms[0].SkillSet9.checked = true;
		   break;	   
	   case "SPOC":
		   document.forms[0].SkillSet15.checked = true;
		   break;
	   case "Voice;Network":
		   document.forms[0].SkillSet2.checked = true;
		   document.forms[0].SkillSet3.checked = true;
		   break;	
	   case "CPE;Network":
		   document.forms[0].SkillSet1.checked = true;
		   document.forms[0].WarrTitle.value = "Warranty";
		   document.forms[0].SkillSet3.checked = true;		      
	   default:
	       
	} //End Switch
}

function processUser() {
	ptloop = 'ptloop10';
     Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Marketing_Toolbox_Group__c, Dealer_Code__c, Name, Sales_Office_RMG__c, Area__c, NIBS_ID__c, Phone, Fax, Email</fieldList><sObjectType>User</sObjectType><ids>'+ ownerid +'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
     action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
    	 processTable()
//       CreateEditHistory(OppNBR, 'User', escape(xmlHttp.responseXML.xml))
    	 var node = xmlHttp.responseXML.documentElement; 
    	 var eitems = node.getElementsByTagName("detail");
    	 if (eitems.length > 0){
    		 if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			 SFDCErrorMessage = 'User: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			 document.forms[0].SFDCErrorFound.value = '1'
    			 SFDCErrorType = "Fatal"
    			 return;
    		 }//end if
    	 }//end if
    }
    else {
    	processTableOther()
//     CreateEditHistory(OppNBR, 'User', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'User: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			document.forms[0].SFDCErrorFound.value = '1'
    			SFDCErrorType = "Fatal"
    			return;
    		}//end if
    	}//end if
    }
     var items = node.getElementsByTagName("retrieveResponse");
 	 document.forms[0].AccountOwner.value =  getNodeValue(items[0],'sf:Name',' ')
	 document.forms[0].SalesOffice.value  =  getNodeValue(items[0],'sf:Sales_Office_RMG__c',' ')
	 document.forms[0].SalesArea.value  =  getNodeValue(items[0],'sf:Area__c',' ')
	 document.forms[0].OwnerNIBS.value  =  getNodeValue(items[0],'sf:NIBS_ID__c',' ')
	 document.forms[0].OwnerPhone.value  =  getNodeValue(items[0],'sf:Phone',' ')
	 document.forms[0].FAXNumber.value  =  getNodeValue(items[0],'sf:Fax',' ')
	 document.forms[0].OwnerEmailAddress.value  =  getNodeValue(items[0],'sf:Email',' ')
	 document.forms[0].OwnerEQ.value  =  getNodeValue(items[0],'sf:Dealer_Code__c',' ') // Issue 4205 + " - " + getNodeValue(items[0],'sf:SOE_ID__c',' ')
     if (getNodeValue(items[0],'sf:Marketing_Toolbox_Group__c',' ').substring(0,3) == "BMG") {
		 document.forms[0].BMGAccount.value = "Yes"
	 }// end if	 
	 else {
		  document.forms[0].BMGAccount.value  = "No"
	 } // End else
} // end function	

function processNSCUser(LUKey) {
	ptloop = 'ptloop11';
    Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Name, Email</fieldList><sObjectType>User</sObjectType><ids>'+ LUKey+'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
    action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
//      CreateEditHistory(OppNBR, 'NSCUser', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.responseXML.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'NSC User: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			SFDCErrorType = "Warning"
    			return;
    		}//end if
    	}//end if
    }
    else {
    	processTableOther()
//    	CreateEditHistory(OppNBR, 'NSCUser', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'NSC User: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			SFDCErrorType = "Warning"
    			return;
    		}//end if
    	}//end if
    }
    
    var items = node.getElementsByTagName("retrieveResponse");
	if (document.forms[0].NSCTeamingRep.value == "") {
		document.forms[0].NSCTeamingRep.value = getNodeValue(items[0],'sf:Email','')
	}// end if
	else {
		  document.forms[0].NSCTeamingRep.value = document.forms[0].NSCTeamingRep.value + ';'+ getNodeValue(items[0],'sf:Email','')
	} // end else 	  
} // end function	

function processCampaign() {
	ptloop = 'ptloop12';
    Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Name</fieldList><sObjectType>Campaign</sObjectType><ids>'+ campaignid +'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
    action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
//      CreateEditHistory(OppNBR, 'Campaign', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.responseXML.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Campaign: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
    }
    else {
    	processTableOther()
//    	CreateEditHistory(OppNBR, 'Campaign', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Campaign: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
    }
    
    var items = node.getElementsByTagName("retrieveResponse");
	document.forms[0].Campaign.value = getNodeValue(items[0],'sf:Name','')
} // end function	

function processSiteContact() {
	ptloop = 'ptloop13';
    Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Name, Phone, Email</fieldList><sObjectType>Contact</sObjectType><ids>'+ SiteKey+'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
    action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
//      CreateEditHistory(OppNBR, 'SiteContact', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.responseXML.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Site Contact: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
    }
    else {
    	processTableOther()
//    	CreateEditHistory(OppNBR, 'SiteContact', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Site Contact: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
    }
    
    var items = node.getElementsByTagName("retrieveResponse");
	document.forms[0].SiteContact.value = getNodeValue(items[0],'sf:Name','') + "; " + getNodeValue(items[0],'sf:Phone','') + "; " + getNodeValue(items[0],'sf:Email','')
} // end function	

function processCase() {
	var frm = window.document.forms[0];
	ptloop = 'ptloop14';
    Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Service_Location__c, Billing_Account_Number__c, Owner_Manager_Email__c, Billing_System__c, Service_Location_Detail__c, DID_Numbers__c, Requested_Due_Date__c, Bill_Effective_Date__c, Contract_Numbers__c, Disconnect_Reason__c, Circuit_or_Internet_Port_Request__c, Case_Source__c, CaseNumber, CPE__c, Voice__c, Network__c, Long_Distance__c, HSI__c, ECI__c, Winback__c, AC_Type__c, ContactID, Sales_Agent_Name__c, ownerid, Associated_Circuit_ID__c, Authorized_Parties__c, Contact_Customer_with_Resolution__c, Description, Frequency_of_Study__c, Lines_Included_in_Traffic_Study__c, Report_Format__c, Traffic_Study_End_Date__c, Traffic_Study_Start_Date__c</fieldList><sObjectType>Case</sObjectType><ids>'+ OppNBR +'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
    action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
//      CreateEditHistory(OppNBR, 'Case', escape(xmlHttp.responseXML.xml))
    	//alert(xmlHttp.responseXML.xml)
    	var node = xmlHttp.responseXML.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Account Case: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			document.forms[0].SFDCErrorFound.value = '1'
    			SFDCErrorType = "Fatal"
    			return;
    		}// end if
    	}// end if
    }
    else {
    	processTableOther()
//    	CreateEditHistory(OppNBR, 'Case', escape(xmlHttp.responseXML.xml))
    //	alert(xmlHttp.responseXML.xml)
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Account Case: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			document.forms[0].SFDCErrorFound.value = '1'
    			SFDCErrorType = "Fatal"
    			return;
    		}// end if
    	}// end if
    }
    
    var items = node.getElementsByTagName("retrieveResponse");
	document.forms[0].OppName.value = getNodeValue(items[0],'sf:CaseNumber','') + ' - ' + getNodeValue(items[0],'sf:AC_Type__c',''); 
	rtn = getNodeValue(items[0],'sf:Case_Source__c','')
	for (c = 0; c <= document.forms[0].OppSource.options.length-1; c++) {
		// if (document.getElementById('OppSource').options[c].text == rtn) {
		//	 document.getElementById('OppSource').selectedIndex = c;
			 if (frm["OppSource"].options[c].text == rtn) {
				 frm["OppSource"].selectedIndex = c;
			 break;
		 } // end if
	} // end for
	document.forms[0].ApprovalSubmittedBy.value = document.forms[0].UName.value
	var now = new Date();
	document.forms[0].ApprovalSubmittedDt.value = formatDate(now, "MM/dd/yyyy hh:mm a")
	document.forms[0].ApprovedBy.value = "Simple Order Auto-Approved" 
	document.forms[0].ApprovedDate.value = formatDate(now, "MM/dd/yyyy hh:mm a")
	document.forms[0].ICAREEmail.value = "Send"
	document.forms[0].Status.value = "Approved"
	document.forms[0].SPRApproval.value = "No"
	document.forms[0].ReturnToSales.value  = ""
	document.forms[0].ReturnToSalesEmail.value = ""
	document.forms[0].SalesManagerEmail.value = getNodeValue(items[0],'sf:Owner_Manager_Email__c','')
	document.forms[0].CaseType.value = getNodeValue(items[0],'sf:AC_Type__c','')
	document.forms[0].ContractDate.value = formatDate(now, "MM/dd/yyyy")
	document.forms[0].SimpleOrder.value = "Simple Order"
	document.forms[0].ComplexReminder.value = "N"
	document.forms[0].BillingAccount.value = getNodeValue(items[0],'sf:Billing_Account_Number__c','')		
	document.forms[0].SkillSet1.checked = (getNodeValue(items[0],'sf:CPE__c','false') == 'true')  // Issue 4205
	document.forms[0].SkillSet2.checked = (getNodeValue(items[0],'sf:Voice__c','false') == 'true')  // Issue 4205
	document.forms[0].SkillSet3.checked = (getNodeValue(items[0],'sf:Network__c','false') == 'true')  // Issue 4205
	document.forms[0].SkillSet4.checked = (getNodeValue(items[0],'sf:Winback__c','false') == 'true')  // Issue 4205
	document.forms[0].SkillSet5.checked = (getNodeValue(items[0],'sf:Long_Distance__c','false') == 'true')  // Issue 4205
	document.forms[0].SkillSet6.checked = (getNodeValue(items[0],'sf:HSI__c','false') == 'true')  // Issue 4205
	document.forms[0].SkillSet7.checked = (getNodeValue(items[0],'sf:ECI__c','false') == 'true')  // Issue 4205
	//document.forms[0].SkillSet8.checked = (getNodeValue(items[0],'sf:Billing__c','false') == 'true')  // Issue 4205
	serviceAddress = getNodeValue(items[0],'sf:Service_Location__c','')
    if (serviceAddress != "") {
        processServiceAddress(serviceAddress)
    }    

    ownerid = getNodeValue(items[0],'sf:OwnerId',' ')
	SiteKey = getNodeValue(items[0],'sf:ContactId','')
	//NSCKey = getNodeValue(items[0],'sf:Sales_Agent_Name__c','')
	CCKey = getNodeValue(items[0],'sf:Sales_Agent_Name__c','')
	campaignid = ""
	temp = getNodeValue(items[0],'sf:Requested_Due_Date__c',' ')
	if (temp == ' ') {
		document.forms[0].ReqDueDate.value = ''}
	else {
		  var tempdate = new Date(temp.substring(0,4)+"/"+ temp.substring(5,7)+"/"+ temp.substring(8,10)) 
		  document.forms[0].ReqDueDate.value = formatDate(tempdate,"MM/dd/yyyy")
	}// end else			
	if (document.forms[0].ASPContract.value == "") {
		document.forms[0].ASPContract.value = getNodeValue(items[0],'sf:CaseNumber','')
	}// end if
} // end function

function processServiceAddress(serviceAddress) {
	ptloop = 'ptloop15';
    Data = '<?xml version="1.0" encoding="UTF-8"?><soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><soapenv:Header><ns1:SessionHeader soapenv:mustUnderstand="0" xmlns:ns1="urn:enterprise.soap.sforce.com"><ns2:sessionId xmlns:ns2="urn:enterprise.soap.sforce.com">'+sessId+'</ns2:sessionId></ns1:SessionHeader></soapenv:Header><soapenv:Body><retrieve xmlns="urn:enterprise.soap.sforce.com"><fieldList>Service_Address_Line_1__c, Service_Address_Line_2__c, City__c, State__c, Zip__c</fieldList><sObjectType>Service_Location__c</sObjectType><ids>'+ serviceAddress +'</ids></retrieve></soapenv:Body></soapenv:Envelope>'
    action = 'retrieve'
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){	
    	processTable()
//      CreateEditHistory(OppNBR, 'ServiceAddress', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.responseXML.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Site Contact: ' + xmlHttp.responseXML.getElementsByTagName("sf:exceptionMessage")[0].text
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
    }
    else {	
    	processTableOther()
//    	CreateEditHistory(OppNBR, 'ServiceAddress', escape(xmlHttp.responseXML.xml))
    	var node = xmlHttp.documentElement; 
    	var eitems = node.getElementsByTagName("detail");
    	if (eitems.length > 0){
    		if (getNodeValue(eitems[0],'sf:exceptionCode',' ') != '') {
    			SFDCErrorMessage = 'Site Contact: ' + node.getElementsByTagName("sf:exceptionMessage")[0].textContent;
    			SFDCErrorType = "Warning"
    			return;
    		}// end if
    	}// end if
    }
    
    var items = node.getElementsByTagName("retrieveResponse");
    
    document.forms[0].CustAddress.value =  getNodeValue(items[0],'sf:Service_Address_Line_1__c','')
    document.forms[0].CustAddress2.value = getNodeValue(items[0],'sf:Service_Address_Line_2__c','')
    document.forms[0].CustCity.value =  getNodeValue(items[0],'sf:City__c','')
    document.forms[0].CustState.value = getNodeValue(items[0],'sf:State__c','')
    document.forms[0].CustZip.value =  getNodeValue(items[0],'sf:Zip__c','')
} // end function

function processTable() {
	
	    xmlHttp = new ActiveXObject('MSXML2.XMLHTTP.3.0');
        if (xmlHttp==null)  {
            showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
            return;
        }
        xmlHttp.onreadystatechange=function(){  
           if (xmlHttp.readyState==4 || xmlHttp.readyState=="complete"){
              //alert(xmlHttp.responseXML.xml)
           } // end if
          } // end function        
    try{
          xmlHttp.open("POST", sfdcurl , false);
		  xmlHttp.setRequestHeader("User-Agent","MSIE 6.0");
          xmlHttp.setRequestHeader("Content-Type", "text/xml; charset=utf-8");
		  xmlHttp.setRequestHeader("SoapAction",action);
		  xmlHttp.setRequestHeader("Content-Length",Data.length);
		  xmlHttp.setRequestHeader("Host",host);
          xmlHttp.send(Data);
        } // end try 
    catch (ex){
    	document.getElementById("loading").className = "loading-invisible";  
    	showDialog('Warning',ex.description+"<br>"+ex.message+"<br>"+ex.number+"<br>"+sfdcurl+"<br>"+signonid+"<br>"+sfdcpswd,'warning','N','N','Y')
    	
        //document.forms[0].SFDCErrorFound.value = 'Unknown SFDC Error, SFDC Update terminated'
          return;
    } // end catch
} // end function

function processTableOther() {
	xmlHttp = new Document();
	histhttp = fnc_createXMLHttpRequest();
	if (xmlHttp==null)  {
        showDialog('Warning','Your browser does not support Ajax, please upgrade to a newer version','warning','N','N','Y')
        return;
    }
	var resultXML = fnc_SSRProcessTable("AgSFDCSOAPRead2", BuildXMLVariables(), ptloop, action, Data, sessId, sfdcurl, AcctNBR, OppNBR, QuoteID, PriceBookID, Product2ID, QuoteLineID, ownerid, CCKey, campaignid, SiteKey, serviceAddress)
	if (resultXML != "" && resultXML != null && resultXML != "undefined" && resultXML != "Error" && resultXML != undefined && resultXML != "null"){	
		xmlHttpParser= new DOMParser();
		xmlHttp= xmlHttpParser.parseFromString(resultXML, "text/html");
		histhttp = resultXML;
		return xmlHttp;
	}
	else {
		document.getElementById("loading").className = "loading-invisible";  
    	showDialog('Warning',ex.description+"<br>"+ex.message+"<br>"+ex.number+"<br>"+sfdcurl+"<br>"+signonid+"<br>"+sfdcpswd,'warning','N','N','Y')    	
        //document.forms[0].SFDCErrorFound.value = 'Unknown SFDC Error, SFDC Update terminated'
          return;
	}
}

function fnc_SSRProcessTable(strAgentName, strXMLvariables, strptloop, strRequestAction, strData, strsessId, strsfdcurl, strAcctNBR, strOppNBR, strQuoteID, strPriceBookID, strProduct2ID, strRateElementID, strownerid, strLUKey, strcampaignid, strSiteKey, strserviceAddress) 
{ 
	debugger;
	var strSFDCAGUrl = "https://" + window.location.host+ "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strptloop="+strptloop+"&strAction="+strRequestAction+"&strData="+strData+"&strsessId="+strsessId+"&strsfdcurl="+strsfdcurl+"&strAcctNBR="+strAcctNBR+"&strOppNBR="+strOppNBR+"&strQuoteID="+strQuoteID+"&strPriceBookID="+strPriceBookID+"&strProduct2ID="+strProduct2ID+"&strRateElementID="+strRateElementID+"&strownerid="+strownerid+"&strLUKey="+strLUKey+"&strcampaignid="+strcampaignid+"&strSiteKey="+strSiteKey+"&strserviceAddress="+strserviceAddress;
	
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
	
} //fnc_SSRProcessTable

function getNodeValue(node, tagname, default_val) {
   var elems = node.getElementsByTagName(tagname);
   //test to see if tags aren't blank and have some value
   if (elems && elems[0] && elems[0].firstChild && elems[0].firstChild.nodeValue) {
     return elems[0].firstChild.nodeValue;
   }
   return default_val;
}

function CreateEditHistory(XMLContract, XMLCallType, XMLReturned) {
	   var xmlHttp3 = new ActiveXObject("MSXML2.XMLHTTP")
	   //var xmlHttp3 = fnc_createXMLHttpRequest();
	   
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
	XMLContract = OppNBR;
	if (ptloop == 'ptloop6'){
		XMLCallType = "QuoteLineItem";
	}
	else if (ptloop == 'ptloop8'){
		XMLCallType = "Product2";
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