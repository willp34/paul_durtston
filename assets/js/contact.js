//New Code

	const form = jQuery('#contactForm')
	
	const messageBox = jQuery("#message-log");
	jQuery(function () {
    jQuery('.input-group .invalid-field').removeClass("invalid-field");
});

	//----------------HELPERS ----------------------
	
	function label(field){
		return field.attr('id')
			.replaceAll('-', ' ')
			.replace(/\b\w/g,c=>c.toUpperCase());
	}
	function showMessasge(text, type='danger'){
		 messageBox.html(
        `<div class="alert alert-${type}"><strong>${type==="danger"?"Error":"Success"}:</strong> ${text}</div>`)
    }
	
	function clearMessage(){
		messageBox.html('')
	}
	
	function setInvalid(field, msg){
		const wrapper = field.closest("div")
		
		wrapper.addClass('invalid-field-el').
			find(".invalid-feedback").addClass("invalid-field")
		field.addClass("is-invalid shake")
		setTimeout(()=>field.removeClass("shake"),400)
		
		showMessasge(msg)	
		
		}
		
	function setValid(field){
		const wrapper = field.closest("div")
		wrapper.removeClass('invalid-field-el')
			.find(".invalid-feedback").removeClass("invalid-field")
	
		field.removeClass("is-invalid").addClass('is-valid')
	}
//------------ Validate rules  --------------->

	const validator_rules = {
		
		required(field){
			if(!jQuery.trim(field.val())){
			   setInvalid(field, `${label(field)} is required`);
            return false;
        }
        return true;
		},
		
		email(field){
			// Strong email regex (not perfect, but good)
		const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
		
		if (!regex.test(field.val())) {
		
			    setInvalid(field, "Enter a valid email address");
				return false
		}
	
		return true;
		}
	};
	
	/// -------- Field Validation E|ngine -------------->

		function validateField(field)
		{
			const rules = field.data("validate");
			if(!rules) return true;
			
			const list = rules.split("|");			
			for(let rule of list){
				if(!validator_rules[rule](field)){
						return false
				}
			}
			setValid(field);
			clearMessage();
			return true;
		}
		
		
		//--------Submit form -------------->
		
		form.on("submit",process_contactform  )
		
		function process_contactform(e){
			e.preventDefault();
			
			let isValid = true;
			
			jQuery('[data-validate]').each( function(){
				
				if(!validateField(jQuery(this))){
					isValid= false
					return false;
				}
			});
			
			if(isValid){
				showMessasge("Form submitted successfully", "success");
			}
			
		}
	
/*
////Old Code
 const form = document.getElementById('contactForm');
jQuery(function () {
    jQuery('.input-group .invalid-field').removeClass("invalid-field");
});

jQuery('.isvalid').on("input", function() {
    var dInput = this.value;
    console.log("Typing  ",dInput);
	if(	jQuery(this).hasClass("email")){
		validateEmail(jQuery(this))
	}
	else if(jQuery(this).hasClass("firstname") || jQuery(this).hasClass('secondname')){
		validateField(jQuery(this))
	}
})
form.addEventListener('submit', function (event) {

	event.preventDefault();
    event.stopPropagation();
	
	
	const email = jQuery('#email');
	const firstName = jQuery('#first-name');
	const secondName = jQuery('#second-name');
	const message = jQuery('#message')

    let isValid = true;
	
	// check firstname
	
	if(jQuery.trim(firstName.val())=='')
	{
		firstName.closest("div").addClass('invalid-field-el').find(".invalid-feedback").addClass("invalid-field")
	}else{
		firstName.closest("div").addClass('invalid-field-el').find(".invalid-feedback").removeClass("invalid-field")
	}
	
	if(jQuery.trim(secondName.val())=='')
	{
		secondName.closest("div").addClass('invalid-field-el').find(".invalid-feedback").addClass("invalid-field")
	}else{
		secondName.closest("div").addClass('invalid-field-el').find(".invalid-feedback").removeClass("invalid-field")
	}

	 // Strong email regex (not perfect, but good)
    const strongEmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
	const emailVal = jQuery.trim(email.val())
    if (!strongEmailRegex.test(emailVal)) {
		console.log("invalid email")
		email.closest("div").addClass('invalid-field-el').find(".invalid-feedback").addClass("invalid-field")
	}else{
        console.log("correct email")
		email.closest("div").addClass('invalid-field-el').find(".invalid-feedback").removeClass("invalid-field")
	
      email.classList.remove('is-invalid');
      email.classList.add('is-valid');
    }
	if(jQuery.trim(message.val())=='')
	{
	 
		message.closest("div").addClass('invalid-field-el').find(".invalid-feedback").addClass("invalid-field")
	}else{
		message.closest("div").addClass('invalid-field-el').find(".invalid-feedback").removeClass("invalid-field")
	}
})


function validateField(field){
	const wrapper = field.closest("div")
	if(jQuery.trim(field.val())=='')
	{
		wrapper.addClass('invalid-field-el').
		find(".invalid-feedback").addClass("invalid-field")
		let id= field.attr('id').replaceAll('-', ' ');
		jQuery( "#message-log" ).html( '<div class="alert alert-danger">  <strong>Error!</strong> Invalid '+id+'.</div>');
		
		field.addClass("is-invalid")
		return false
	}
	
	wrapper.addClass('invalid-field-el')
	.find(".invalid-feedback").removeClass("invalid-field")
	
	field.removeClass("is-invalid")
	return true
	
}

// Valdate email

function validateEmail(field){
	
	const wrapper = field.closest("div");
	const value = jQuery.trim(field.val())
	 // Strong email regex (not perfect, but good)
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
	
    if (!regex.test(value)) {
		console.log("invalid email")
		wrapper.addClass('invalid-field-el')
		.find(".invalid-feedback").addClass("invalid-field")
		jQuery( "#message-log" ).html( '<div class="alert alert-danger">  <strong>Error!</strong> Invalid Email.</div>');
		return false
	}
	jQuery( "#message-log" ).html('')
	wrapper.addClass('invalid-field-el').	
	find(".invalid-feedback").removeClass("invalid-field")
	return true;
	
}

*/