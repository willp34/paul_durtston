<?php  include_once("templates/header.php");?>
<div class="container ">

	<div  id="message-log"></div>
					<div class="row">
						<div class="col-sm">
							<h2>Contact</h2>
						</div>
						<div class="col-sm">
	
					  <div class="form-wrapper">
						<form action="http://localhost/notes-saas/public/index.php/api/addUser" method="post" data-ajax="" class="needs-validation" id="contactForm" novalidate=""> 
								
					<legend  >Name</legend>			
					<div class="row">
							<div class="col-sm">
								<div class="mb-3 mt-3">							 
										<label for="validationCustomFirstname" class="form-label">First Name: (require)</label>
											<div class="input-group has-validation">
											 <div class="pd-validation invalid-feedback  invalid-field">
												First Name is required
											  </div>
											  <input type="text" class="form-control isvalid firstname is-invalid" placeholder="First name " name="first-name" id="first-name"  data-validate="required"
											  aria-describedby="inputGroupPrepend" required>										  
											 
											</div>
									  </div>
							</div>
							<div class="col-sm">
								<div class="mb-3 mt-3">							 
										<label for="validationCustomFirstname" class="form-label">Second Name: (required)</label>
											<div class="input-group has-validation">
											 <div class="invalid-feedback  invalid-field">
												Seccond Name is required
											  </div>
											  <input type="text" class="form-control isvalid secondname is-invalid" placeholder="Second name" name="second-name" id="second-name"  data-validate="required" aria-describedby="inputGroupPrepend" required>										  
											 
											</div>
								  </div>
							
							</div>
				</div>
							  
							  
							  
							<div class="mb-3">
							  <label for="pwd" class="form-label">Email: (required)</label>
							  
							  <div class="input-group   has-validation">
								
							  <div class="invalid-feedback">
									Email is required
								</div>
								<input type="text" class="form-control  isvalid email is-invalid" id="email" placeholder="Enter Email" name="email"  data-validate="required|email" required>
							
							  </div>

							
							  
							</div>
							<div class="mb-3">
							
									<label for="msg" class="form-label">Message (required):</label>
									<div class="invalid-feedback">
									Messagre required
									</div>
									<textarea type="text" class="form-control isvalid is-invalid" id="message" placeholder="Enter message"   data-validate="required"></textarea>									
							</div>
							
							
							  <button type="submit" class="btn btn-primary">Send</button>
							</form>
  

						</div>
						
					  </div>
				
					
				</div>
				
	<?php  include_once("templates/footer.php");?>