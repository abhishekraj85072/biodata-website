let cropper;

function set(id,val){
  document.getElementById(id).innerText = val;
}

function updatePreview(){
  const fields = [
    "name","gender","dob","pob","height","blood","religion",
    "motherTongue","complexion","caste","matric","inter",
    "education","college","profession","organization",
    "father","fatherOcc","mother","motherOcc","brothers",
    "sisters","address","email"
  ];

  fields.forEach(f=>{
    set("p-"+f, document.getElementById(f).value);
  });
}

/* PHOTO LOAD */
function loadPhoto(e){
  const img = document.getElementById("cropImage");
  img.src = URL.createObjectURL(e.target.files[0]);

  if(cropper){
    cropper.destroy();
  }

  cropper = new Cropper(img,{
    aspectRatio: 3 / 4,
    viewMode: 1,
    zoomable: true,
    movable: true,
    background: false
  });
}

/* PHOTO CROP */
function cropPhoto(){
  if(!cropper) return;

  const canvas = cropper.getCroppedCanvas({
    width:600,
    height:800
  });

  document.getElementById("photoPreview").src =
    canvas.toDataURL("image/jpeg");
}

/* PDF DOWNLOAD */
async function downloadPDF(){
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p","mm","a4");

  const el = document.getElementById("biodata");
  const canvas = await html2canvas(el,{scale:2});
  const img = canvas.toDataURL("image/png");

  pdf.addImage(img,"PNG",0,0,210,297);
  pdf.save("Marriage_Biodata.pdf");
}
