//const crypto = require('crypto');
jQuery(document).ready(function () {
	//jQuery('#dialog').dialog();
	
	new DataTable("#example",{
		ajax:'../../Dolphin/php-api/api/index.php',
		columns:[
			{title:"Id", data:'id'},
			{title:"Name",data:'name'},
			{title:"Email",data:'email'},
			{title:"TimeStamp",data:'created_at'},
			{
			title:"Edit",className:'will' ,data:'id',
			render: function(data,type){
				return '<button class="btn  btn-primary process-user" data-toggle="modal" data-target="#userModal" data-action="Put" >'+data+' edit</button>'
			}
		},{
			title:"Delete",data:'id',
			render: function(data,type){
				return '<button class="btn  btn-primary process-user" data-action="Delete" data-uid="'+data+'" id="userDelete" > delete</button>'
			}
		}],
		"fnRowCallback": function(nRow,aData,iDisplayIndex){
			nRow.setAttribute('id',aData[0]);
		},
		dom:'Bfrtip',
		buttons:['edit']
	});
	 	 if(jQuery.cookie('Dolphin')){
			 
			 var dolphintxt = jQuery.cookie('Dolphin');
			 var dolphin =  JSON.parse(dolphintxt);
			// var dolphin = dolphinR.replace('/"[^["]":/g', (match=>match.replace('/"/g',"")));
			 console.log("Data from cookie  "+ dolphin+"   "+dolphin.hasOwnProperty("errors"));
			generate_response(dolphin);
			 
		 }
	
	jQuery(document).on("click",".process-user", function(e) {
		var action = jQuery(this).data("action");
		var tr= jQuery(this).closest('tr');
		switch(action){
			
			case "Put":
					
					var rowData = tr.children('td').map(function(){
						return jQuery(this).text();
					}).get();
					console.log("action required ",rowData,action);
					jQuery(' #userID').val(rowData[0]);
					jQuery('.modal-body #user_name').val(rowData[1]);
					jQuery('.modal-body #email').val(rowData[2]);
					
					jQuery("#userEdit").on("submit", function(e) {
						e.preventDefault();
						var dataProcess =jQuery(this).serialize()
						console.log("modal submit ",dataProcess);
						var action =jQuery(this).attr("action");
		
						 jQuery.ajax({
							 type : jQuery(this).attr("method"),
							 dataType : "json",
							 url : action,
							 data : dataProcess,
							 
							 success: function(response) {
									var jsonString =JSON.stringify(response);
									console.log("Json Data",jsonString);
									
							 },
							 error: function(xhr,ajaxOptions,throwError){
								console.log("Error occured", xhr.status,": ", throwError)
								console.log("Error thrown   :",xhr.responseText);
								}
					  });
					});
					
					
					break;
			case "Delete":
					var user_delete_data = "_method="+action+'&userID='+jQuery(this).data("uid");
					console.log("Delete now",user_delete_data);
					
		
						 jQuery.ajax({
							 type : "POST",
							 dataType : "json",
							 url : "php-api/api/index.php",
							 data : user_delete_data,
							 
							 success: function(response) {
									//var jsonString =JSON.stringify(response);
									console.log("Json Data",response,"row",tr);
									tr.remove();
							 },
							 error: function(xhr,ajaxOptions,throwError){
								console.log("Error occured", xhr.status,": ", throwError)
								console.log("Error thrown   :",xhr.responseText);
								}
					  });
					
					
					break;
			
		}
		
	})
	jQuery(".process").on("submit", function(e) {
			e.preventDefault();

			
			var fd = new FormData();
			var files = jQuery("#fileToupload")[0].files[0];
			fd.append('fileToupload',files);
			var action =jQuery(this).attr("action");
		
			 jQuery.ajax({
				 type : jQuery(this).attr("method"),
				 dataType : "json",
				 url : action,
				 data : fd,
				 contentType:false,
				 processData:false,
				 success: function(response) {
						var jsonString =JSON.stringify(response);
						//jQuery.cookie.json=true;
						jQuery.cookie('Dolphin',jsonString ,{expires:7, path:'/'});
						var sizeinBytes = new Blob([jsonString]).size
						console.log("Size of JSON object in bytes "+sizeinBytes);
						generate_response(response)
						
				 },
				 error: function(xhr,ajaxOptions,throwError){
								console.log("Error occured", xhr.status,": ", throwError)
								console.log("Error thrown   :",xhr.responseText);
								}
		  });
		  
	  })
	  

});

function generate_response(response){
	if(response !=0) {
							//alert(response.like_count);
						if(response.hasOwnProperty("errors")){
							content ='<div class="alert alert-danger " role="alert "> <ul>';
							jQuery("#results #Dolphin_dialog").html("") ;
							jQuery(response.errors).each(function(i,value){
										content = content+"<li>" + value+ "</li>";
									}													
								)
								content= content+"</ul>";
							jQuery("#results #Dolphin_dialog").append(content);	
						}
						if(response.hasOwnProperty("records")){
							content ='<div class="alert alert-success " role="alert "> '+response.records+ ' '+ response.execution_time+ '</div>';
							jQuery("#results #Dolphin_dialog").html("") ;
							jQuery("#results #Dolphin_dialog").append(content);
							
							
						}
						if(response.hasOwnProperty("content")){
							content =response.content;
							jQuery("#results #Dolphin_table_results").html(content);
							jQuery('#Dolphin_table_results tr').each(function(){
						
								console.log("find");
								 jQuery(this).find("span").each(function(){
									// console.log("word grouped ",jQuery(this).html());
									 jQuery(this).css("color",randomString());
								 })
							})
						}		  
						}
						else {
						   alert("Your like could not be added");
						}
	
}

function randomString(){
	let randNum = Math.random().toString();

	let md5Hash=CryptoJS.MD5(randNum).toString();
	//var md5Hash=md5(randNum).toString();
	return '#'+md5Hash.substr(0,6);
}
