var NamePicker = {
    target_field: "",
	target_type: "",
	remember_last: false,
	
	init: function(settings){
		NamePicker.settings = settings;
		$("search_results").innerHTML=this.settings["prompt"];
		     
	},

	reset: function (){
		Element.hide('search_spinner');
		$("search_text").value="";
		$("search_results").innerHTML=this.settings["prompt"];
	},
	
	open: function(caller, field, type, prompt){

		if (!this.RememberLast)
			this.reset();
	         
		this.target_field = field;
		this.target_type = type;
		$('NamesPickerLabel').innerHTML=prompt;
		Element.setStyle('NamesPicker', {position: 'absolute', top: '47px', left: '200px'} );
		new Form.Element.Observer('search_text', 1, this.lookup);
		new Effect.Appear('NamesPicker');
	},

	close: function(){
		new Effect.Fade('NamesPicker');

	},

	add: function(name){
		switch (this.target_type){
			case "single":
				$(this.target_field).value = name;
				new Effect.Highlight(this.target_field, { queue: 'front' }); //'Message');
				this.close();
			break;
			
			case "multi":
				$(this.target_field).value+=name+'\n';
			break;
			
			case "table":
				var row = "<tr>";
				row+="<td>"+name+"<input type=\"hidden\" name=\""+this.target_field+"\" value=\""+name+"\"></td>";
				row+="<td><img alt=\"Remove this name&#013;"+name+"\" src=\"images/icons/remove.gif\" onclick=\"NamePicker.remove(this.parentNode.parentNode)\"></td>";
				row+="</tr>";
				
				new Insertion.Bottom(this.target_field+'-List', row);
			break;
			
		}
	},

	lookup: function(element, value) {
		if (value=="") return;
			new Ajax.Request(
      		  NamePicker.settings['addressbook']+'/'+NamePicker.settings['viewname']+'?readviewentries&count=7&CollapseView',
         			{asynchronous:true, evalScripts:true, 
           			onSuccess:NamePicker.list_results, 
           			onLoading:function(request)
            		{Element.show('search_spinner')},
          	 	method:'get', parameters:'startkey=' + value }
		)
	},

	list_results: function (response){
		var root = response.responseXML;

		var entries = root.getElementsByTagName("viewentry");
	
		var outputHTML = "<table class='names'>";
		outputHTML += "<col></col>";
 		outputHTML += "<col width='16'></col>";
 	
		for (var i=0; i<entries.length; i++) {
			person= entries[i].getElementsByTagName("text").item(NamePicker.settings["column"]-1).firstChild.nodeValue;
			outputHTML+= "<tr onclick=\"NamePicker.add(this.firstChild.innerHTML)\"><td>"+person+"</td></tr>";
		}
		outputHTML+= "</table>";
		$('search_results').innerHTML = outputHTML;
		Element.hide('search_spinner');
	},

	remove: function (row){
		Element.remove(row);
	},
	
		findPosX: function(obj) 
	{	
		var curleft = 0;
		if (obj.offsetParent)
		{
			while (obj.offsetParent)
			{
				curleft += obj.offsetLeft
				obj = obj.offsetParent;
			}
		}
		else if (obj.x)
			curleft += obj.x;
		
		return curleft;
	},

	findPosY: function(obj)
	{
		var curtop = 0;
		if (obj.offsetParent)
		{
			while (obj.offsetParent)
			{
				curtop += obj.offsetTop
				obj = obj.offsetParent;
			}
		}
		else if (obj.y)
			curtop += obj.y;
			
		return curtop;
	}
} 