var xmlHttpLO;
var docName;
var LockedID;
var LockedBy;

function LockOut(id, rType) { 
	debugger;
	docName="";
    if (rType == "Edit" && document.forms[2].UserRole.value == "Reader") {
        showDialog('Error','Package editing is not allow for Anonymous access. Please signon to application to edit information','error','N','N','Y');
        return
    } 
    
    if(navigator.userAgent.toLowerCase().indexOf('msie')!=-1 || navigator.appVersion.toLowerCase().indexOf('trident/') > 0){
    	xmlHttpLO = new ActiveXObject("Microsoft.XMLHTTP");
    	url = "https://kcmktp01/lockeddo.nsf/locked?ReadViewEntries&StartKey=" + id + "&count=1";
    	xmlHttpLO.onreadystatechange=function(){  
    		if ((xmlHttpLO.readyState==4 || xmlHttpLO.readyState=="complete") && xmlHttpLO.status == 200) {
    	    		var root = xmlHttpLO.responseXML;
    	        	var entries = root.getElementsByTagName("entrydata");
    	        	if (entries.length > 0) {
    	        		if(entries.length >= 1){
    	        			LockedID = entries[0].getElementsByTagName("text").item(0).firstChild.nodeValue;
    	        		}
    	        		if(entries.length >= 2){
    	        			LockedBy = entries[1].getElementsByTagName("text").item(0).firstChild.nodeValue ;
    	        		}
    	            	docName = document.forms[2].UserName.value;
    	            	if (LockedID == id) {
    	                		if (document.forms[2].isAdmin.value != '1') {
    	                    		if (LockedBy.toUpperCase() != docName.toUpperCase()){
    	                        	showDialog('Warning','The current requested package has been locked from editing/viewing by ' + LockedBy,'warning','N','N','Y');
    	                    	}
    	                    	else {
    	                         	if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    	   	                  		if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	                         		window.location.href =  strUrl;
    	                    		}
    	              			}          
    	               			else {
    	                    		if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    	   	             			if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	                    			window.location.href =  strUrl;}     
    	               	}
    	            else {
    	   	     		if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    	   	           	if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	                  	window.location.href =  strUrl; } 
    	       			}     
    	   		else {
    	            if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    	   	     	if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	   	     		window.location.href =  strUrl; }        	         	 
    	    		}
    	   	}
    	 
    	try{
    		xmlHttpLO.open("GET", url, true);
    		xmlHttpLO.setRequestHeader("Content-Type", "text/xml");
    		xmlHttpLO.send(url);
    	}catch (ex){
    		alert(ex.message);
    	}   	
    		
    } else {
    	/* Not Microsoft Internet Explorer detected in. */
    	var tmpRsLst;
    	docName = "";
    	LockedID = "";
    	LockedBy = "";
    	    	
    	if(id != ""){ //if(id != "")
    		var resultLOVal = runLockAgent("agLockAgent", BuildXMLVariables(), id);    		
    		if (resultLOVal != "" && resultLOVal != null && resultLOVal != "undefined" && resultLOVal != "Error" && resultLOVal != undefined && resultLOVal != "null"){
    			if(resultLOVal.indexOf("~~~~~") !=-1){
    				tmpRsLst = resultLOVal.split("~~~~~");
    				LockedID = tmpRsLst[0].toString();
    				LockedBy = tmpRsLst[1].toString();
    			}else{
    				LockedID = resultLOVal;
    			}    			
    			docName = document.forms[2].UserName.value;
    	         if (LockedID == id) {
    	             if (document.forms[2].isAdmin.value != '1'){
    	                 if (LockedBy.toUpperCase() != docName.toUpperCase()){
    	                     showDialog('Warning','The current requested package has been locked from editing/viewing by ' + LockedBy,'warning','N','N','Y')
    	                 }
    	                 else {
    	                      if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    		                  if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	                      window.location.href =  strUrl;
    	                 }
    	            }          
    	            else {
    	                 if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    		             if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	                 window.location.href =  strUrl;
    	                 }     
    	         }
    	         else {
    	               if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    		           if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	               window.location.href =  strUrl;
    	         } 
    			
    		}else{//if (resultLOVal != ""
    	         if (rType == "View") {var strUrl = "/aspweb.nsf/0/" + id + "?OpenDocument"}
    		     if (rType == "Edit") {var strUrl = "/aspweb.nsf/0/" + id + "?EditDocument"}
    	         window.location.href =  strUrl;
    		}//if (result != ""	
    	}    		
    } /* Not Microsoft Internet Explorer detected in. */
}


//CrossBrowser Function - - - 
//Builds the XML variables that will be sent to the agent. 
function BuildXMLVariables() 
{ 
//This "If" condition tests the browser (for Mozzilla, non IE). 
if (document.implementation.createDocument) 
{ 
   var parser = new DOMParser(); 
   xmlString = "<doc>" 
   xmlString = xmlString + "<DocID>" + document.forms[2].udocid.value + "</DocID>" 
   xmlString = xmlString +  "</doc>" 
   objDOM = parser.parseFromString(xmlString, "text/xml"); 
} 
//This "If" condition tests the browser (for IE).  If you have a specific    // browser test you'd like to do here, thats fine.   
else if (window.ActiveXObject) 
{ 
   var objDOM = new ActiveXObject("Microsoft.XMLDOM") 
   RootEl = objDOM.createNode(1, "RootElement", "") 
   objDOM.documentElement = RootEl 
} 
return objDOM; 
} 


//Cross-Browser ----- Calls the Agent 
function runLockAgent(strAgentName, strXMLvariables, strLockUnid) { 
debugger; 
strUrl = "https://" + window.location.host + "/ASPWEB.NSF/"+ strAgentName+"?OpenAgent"+"&strLKID="+strLockUnid;
// This "If" condition tests the browser (for Mozzilla, non IE). 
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
resp = objHTTP.responseText; 
var parser=new DOMParser();
var xmlDoc = parser.parseFromString(objHTTP.responseText, "text/html");
var lockOutReturnVal = xmlDoc.getElementById("lockOutRTag").innerHTML;
objHTTP = null; 
if (lockOutReturnVal != "" && lockOutReturnVal != null && lockOutReturnVal != "undefined" && lockOutReturnVal != "Error" && lockOutReturnVal != undefined && lockOutReturnVal != "null"){
	 return lockOutReturnVal;
}else{
	return "";
	}
}
