
var nameInput = document.getElementById("fullName")
var phoneInput = document.getElementById("phoneNumber")
var emailInput = document.getElementById("emailAddress")
var addressInput = document.getElementById("address")
var groupInput = document.getElementById("group")
var notesInput = document.getElementById("notes")
var favoriteInput = document.getElementById("isFavorite")
var emergencyInput = document.getElementById("isEmergency")
var photoInput = document.getElementById("photoInput")



var contactDetails = []

var getDataFromLocalStorage = localStorage.getItem("contantData")


if(getDataFromLocalStorage){

    contactDetails = JSON.parse(getDataFromLocalStorage)
    displayContact()
    displayFavoruite()
    displayEmergency()
}else{
    document.getElementById("alert").classList.remove("d-none")
}



function addContact(){


    if(validName() && validPhone() && validEmail()){
        
    var contactObject = {
        name : nameInput.value , 
        phone : phoneInput.value , 
        email : emailInput.value , 
        address : addressInput.value , 
        group : groupInput.value , 
        note : notesInput.value , 
        favorite : favoriteInput.checked , 
        emergency : emergencyInput.checked , 
        photo : photoInput.files , 
    }

    contactDetails.push( contactObject )

    
    displayContact()
    saved()
    clearForm()
    displayFavoruite()
    displayEmergency()

    localStorage.setItem("contantData" , JSON.stringify(contactDetails))
    }

}

function displayContact(){

    var card = ""

    if (contactDetails.length != 0) {

        for( var i = 0 ; i < contactDetails.length ; i++ ){

            card += `
                <div class="col-md-6">

                    <div class="contact-card">
                        <div class="contact-header">
                            <div class="contact-avatar bg-danger">
                                AL
                            </div>
                            <div class="contact-info">
                                <h4>${contactDetails[i].name}</h4>
                            </div>
                        </div>

                        <div class="contact-details">
                            <div class="contact-detail phone">
                                <i class="fas fa-phone"></i>
                                <span>${contactDetails[i].phone}</span>
                            </div>

                            <div class="contact-detail email">
                                <i class="fas fa-envelope"></i>
                                <span>${contactDetails[i].email}</span>
                            </div>

                            <div class="contact-detail address">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${contactDetails[i].address}</span>
                            </div>
                        </div>

                        <div class="contact-tags">
                            <span class="tag other">Other</span>
                        </div>

                        <div class="contact-actions">
                            <button class="contact-action call" title="Call">
                                <a href="tel:${contactDetails[i].phone}">
                                    <i class="fas fa-phone"></i>
                                </a>
                            </button>

                            <button class="contact-action email" title="Email">
                                <a href="mailto:${contactDetails[i].email}">
                                    <i class="fas fa-envelope"></i>
                                </a>
                            </button>

                            <button onclick="favoriteContent(${i})" class="contact-action favorite" title="Favorite">
                                <i class="far fa-star"></i>
                            </button>

                            <button onclick="emergencyContent(${i})" class="contact-action emergency" title="Emergency">
                                <i class="far fa-heart"></i>
                            </button>

                            <button onclick="readyToUpdate(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal" class="contact-action" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>

                            <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>

                </div>
            `

        }

    } else {

        card = `<p class="alert alert-danger text-center">No contacts found</p>`

    }

    document.getElementById("rowData").innerHTML = card

}

function saved(){
    Swal.fire({
  title: "Added!",
  text:"Contact has been added successfully.",
  icon: "success",
  draggable: true,
  showConfirmButton : false,
    timer: 1500
})

document.querySelector(".btn-close").click();
}


function clearForm() {
    nameInput.value=""
    phoneInput.value =""
    emailInput.value =""
    addressInput.value =""
    groupInput.value =""
    notesInput.value =""
    favoriteInput.checked="" 
    emergencyInput.checked =""
       
}

function deleteContact(index){

    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert content!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {

        if(result.isConfirmed == true){

            contactDetails.splice(index, 1)

            displayContact()
            displayFavoruite()
            displayEmergency()

            localStorage.setItem("contantData", JSON.stringify(contactDetails))

            Swal.fire({
                title: "Deleted!",
                text: "Your content has been deleted.",
                icon: "success",
                timer: 1500
            });

        }

    });

}


var updatedIndex = 0

function readyToUpdate(index){

    document.getElementById("addContactModal").classList.add("show")
    document.getElementById("addContactModal").style.display ="block"
    
    updatedIndex = index

   nameInput.value = contactDetails[index].name
   phoneInput.value = contactDetails[index].phone
   emailInput.value = contactDetails[index].email
   addressInput.value = contactDetails[index].address
   groupInput.value = contactDetails[index].group
   notesInput.value = contactDetails[index].note
   favoriteInput.checked = contactDetails[index].favorite
   emergencyInput.checked = contactDetails[index].emergency

   
    document.getElementById("saveContactBtn").classList.add("d-none")
    document.getElementById("updateContactBtn").classList.remove("d-none")
    

}

function updatedContent(){

   

    var contactObject = {
        name : nameInput.value , 
        phone : phoneInput.value , 
        email : emailInput.value , 
        address : addressInput.value , 
        group : groupInput.value , 
        note : notesInput.value , 
        favorite : favoriteInput.checked , 
        emergency : emergencyInput.checked , 
    }

    contactDetails.splice(updatedIndex ,1 ,contactObject)
    localStorage.setItem("contantData" , JSON.stringify(contactDetails))

        Swal.fire({
  title: "Updated!",
  text:"Contact has been updated successfully.",
  icon: "success",
  draggable: true,
  showConfirmButton : false,
    timer: 1500
})
document.querySelector(".btn-close").click();


    
    displayContact()
    clearForm()






}

var searchInput = document.getElementById("searchInput")

function searchContent(){

    var userInput = searchInput.value

    var card = ""

        for( var i = 0 ; i < contactDetails.length ; i++ ){

            if( contactDetails[i].name.toLowerCase().includes( userInput.toLowerCase() ) ){

            card += `
                <div class="col-md-6">

                    <div class="contact-card">
                        <div class="contact-header">
                            <div class="contact-avatar bg-danger">
                                AL
                            </div>
                            <div class="contact-info">
                                <h4>${contactDetails[i].name}</h4>
                            </div>
                        </div>

                        <div class="contact-details">
                            <div class="contact-detail phone">
                                <i class="fas fa-phone"></i>
                                <span>${contactDetails[i].phone}</span>
                            </div>

                            <div class="contact-detail email">
                                <i class="fas fa-envelope"></i>
                                <span>${contactDetails[i].email}</span>
                            </div>

                            <div class="contact-detail address">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${contactDetails[i].address}</span>
                            </div>
                        </div>

                        <div class="contact-tags">
                            <span class="tag other">Other</span>
                        </div>

                        <div class="contact-actions">
                            <button class="contact-action call" title="Call">
                                <a href="tel:${contactDetails[i].phone}">
                                    <i class="fas fa-phone"></i>
                                </a>
                            </button>

                            <button class="contact-action email" title="Email">
                                <a href="mailto:${contactDetails[i].email}">
                                    <i class="fas fa-envelope"></i>
                                </a>
                            </button>

                            <button class="contact-action favorite" title="Favorite">
                                <i class="far fa-star"></i>
                            </button>

                            <button class="contact-action emergency" title="Emergency">
                                <i class="far fa-heart"></i>
                            </button>

                            <button onclick="readyToUpdate(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal" class="contact-action" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>

                            <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>

                </div>
            `
            }else if ( contactDetails[i].phone.toLowerCase().includes( userInput.toLowerCase() )){
                card += `
                <div class="col-md-6">

                    <div class="contact-card">
                        <div class="contact-header">
                            <div class="contact-avatar bg-danger">
                                AL
                            </div>
                            <div class="contact-info">
                                <h4>${contactDetails[i].name}</h4>
                            </div>
                        </div>

                        <div class="contact-details">
                            <div class="contact-detail phone">
                                <i class="fas fa-phone"></i>
                                <span>${contactDetails[i].phone}</span>
                            </div>

                            <div class="contact-detail email">
                                <i class="fas fa-envelope"></i>
                                <span>${contactDetails[i].email}</span>
                            </div>

                            <div class="contact-detail address">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${contactDetails[i].address}</span>
                            </div>
                        </div>

                        <div class="contact-tags">
                            <span class="tag other">Other</span>
                        </div>

                        <div class="contact-actions">
                            <button class="contact-action call" title="Call">
                                <a href="tel:${contactDetails[i].phone}">
                                    <i class="fas fa-phone"></i>
                                </a>
                            </button>

                            <button class="contact-action email" title="Email">
                                <a href="mailto:${contactDetails[i].email}">
                                    <i class="fas fa-envelope"></i>
                                </a>
                            </button>

                            <button class="contact-action favorite" title="Favorite">
                                <i class="far fa-star"></i>
                            </button>

                            <button class="contact-action emergency" title="Emergency">
                                <i class="far fa-heart"></i>
                            </button>

                            <button onclick="readyToUpdate(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal" class="contact-action" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>

                            <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>

                </div>
            `
            }else if(contactDetails[i].email.toLowerCase().includes( userInput.toLowerCase() )){
                  card += `
                <div class="col-md-6">

                    <div class="contact-card">
                        <div class="contact-header">
                            <div class="contact-avatar bg-danger">
                                AL
                            </div>
                            <div class="contact-info">
                                <h4>${contactDetails[i].name}</h4>
                            </div>
                        </div>

                        <div class="contact-details">
                            <div class="contact-detail phone">
                                <i class="fas fa-phone"></i>
                                <span>${contactDetails[i].phone}</span>
                            </div>

                            <div class="contact-detail email">
                                <i class="fas fa-envelope"></i>
                                <span>${contactDetails[i].email}</span>
                            </div>

                            <div class="contact-detail address">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${contactDetails[i].address}</span>
                            </div>
                        </div>

                        <div class="contact-tags">
                            <span class="tag other">Other</span>
                        </div>

                        <div class="contact-actions">
                            <button class="contact-action call" title="Call">
                                <a href="tel:${contactDetails[i].phone}">
                                    <i class="fas fa-phone"></i>
                                </a>
                            </button>

                            <button class="contact-action email" title="Email">
                                <a href="mailto:${contactDetails[i].email}">
                                    <i class="fas fa-envelope"></i>
                                </a>
                            </button>

                            <button class="contact-action favorite" title="Favorite">
                                <i class="far fa-star"></i>
                            </button>

                            <button class="contact-action emergency" title="Emergency">
                                <i class="far fa-heart"></i>
                            </button>

                            <button onclick="readyToUpdate(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal" class="contact-action" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>

                            <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>

                </div>
            `
            }
                
        }
        
        if(card==""){
             card = `<p class="alert alert-danger text-center">No contacts found</p>`
        }

 
    document.getElementById("rowData").innerHTML = card




}


function favoriteContent(index){
    
    if(contactDetails[index].favorite == false){
        
        contactDetails[index].favorite = true
        
    }else{
        
        contactDetails[index].favorite = false
        
    }
    displayFavoruite()
    localStorage.setItem("contantData" , JSON.stringify(contactDetails))

    
}


function displayFavoruite(){

    var box =""
    
    for(var i =0 ; i< contactDetails.length ; i++){
        
        if( contactDetails[i].favorite == true){
            
            box +=`
            <div class="sidebar-contact-card">
                      <div class="sidebar-contact-avatar" style="background: #3b82f6">
                        SG
                      </div>
                      <div class="sidebar-contact-info">
                        <h5>${contactDetails[i].name}</h5>
                        <p>${contactDetails[i].phone}</p>
                      </div>
                      <button class="sidebar-call-btn favorites-call">
                        <a href="tel:${contactDetails[i].phone}">
                                    <i class="fas fa-phone"></i>
                        </a>
                      </button>
                    </div>
            `
    
    
        }
    }
        
        document.getElementById("favoritesList").innerHTML= box


}

function emergencyContent(index){
    
    if(contactDetails[index].emergency == false){
        
        contactDetails[index].emergency = true
        
    }else{
        
        contactDetails[index].emergency = false
        
    }
    displayEmergency()
    localStorage.setItem("contantData" , JSON.stringify(contactDetails))

    
}


function displayEmergency(){

    var box =""
    
    for(var i =0 ; i< contactDetails.length ; i++){
        
        if( contactDetails[i].emergency == true){
            
            box +=`
            
              <div class="emergency-list" id="emergencyList">
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactDetails[i].name}</h5>
                    <p>${contactDetails[i].phone}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <a href="tel:${contactDetails[i].phone}">
                                    <i class="fas fa-phone"></i>
                    </a>
                  </button>
                </div>
            `
    
    
        }
    }
        
        document.getElementById("emergencyList").innerHTML= box


}


function validName(){

    var contentNameRegex = /^[A-Z]*[a-zA-Z ]{1,49}$/

    var contentName = nameInput.value

    if(contentNameRegex.test(contentName)){

    nameInput.classList.add("is-valid")
    nameInput.classList.remove("is-invalid")

    document.getElementById("namemsg").classList.add("d-none")


    return true

    }else{

    nameInput.classList.remove("is-valid")
    nameInput.classList.add("is-invalid")

    document.getElementById("namemsg").classList.remove("d-none")

    return false
    }
}

function validPhone(){

    var contactPhoneRegex = /^\+?2?(010|011|012|015)[0-9]{8}$/

    var contactPhone = phoneInput.value

    if(contactPhoneRegex.test(contactPhone)){
        phoneInput.classList.add("is-valid")
        phoneInput.classList.remove("is-invalid")
        document.getElementById("phonemsg").classList.add("d-none")
        return true
    }else{
        phoneInput.classList.remove("is-valid")
        phoneInput.classList.add("is-invalid")
        document.getElementById("phonemsg").classList.remove("d-none")
        return false
    }
}

function validEmail(){

    var contactEmailRegex = /^[a-zA-z *&%$#@0-9]{2,20}@(gmail|outlook|).com$/gm
    
    var contactEmail = emailInput.value

    if( contactEmailRegex.test(contactEmail)){
        emailInput.classList.add("is-valid")
        emailInput.classList.remove("is-invalid")
        document.getElementById("emailmsg").classList.add("d-none")

        return true

    }else{
        emailInput.classList.remove("is-valid")
        emailInput.classList.add("is-invalid")
        document.getElementById("emailmsg").classList.remove("d-none")

        return false

    }
}

function totalCount(){
    num =` <div class="stat-value" id="totalContacts" onclick="totalCount()">${contactDetails.length}</div>
`
    
    console.log(contactDetails.length);

    document.getElementById("totalContacts").innerHTML=num

    
}
