function loadData(cat) {
  $.get('/data/' + cat, show);
}

function searchData() {
  let text = $('#search').val();
  $.get('/search/' + text, show);
}

function show(data) {
  let html = '';
  data.forEach(i => {
    html += `
    <div class="col-md-4">
      <div class="card">
        <img src="${i.image}" class="card-img-top">
        <div class="card-body">
          <h5>${i.title}</h5>
        </div>
      </div>
    </div>`;
  });
  $('#content').html(html);
}

$('#form').submit(function(e){
  e.preventDefault();
  let fd = new FormData(this);

  $.ajax({
    url:'/upload',
    method:'POST',
    data:fd,
    contentType:false,
    processData:false,
    success:()=>alert('Uploaded')
  });
});
// show/hide form
function toggleForm() {
  $('#uploadBox').toggle();
}

// upload form submit
$('#uploadForm').submit(function(e){
  e.preventDefault();

  const formData = new FormData(this);
  formData.append('category', type); // auto category

  $.ajax({
    url:'/upload',
    method:'POST',
    data:formData,
    contentType:false,
    processData:false,
    success:function(){
      alert('Uploaded ✅');
      location.reload();
    }
  });
});