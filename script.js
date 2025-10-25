let searchForm = doucment.queryselector('.header .flex .search-form');
let searchToggler = doucment.queryselector('#search-toggler');

searchToggler.onclick = () =>{
    searchForm.classlist.toggle('active');
}

window.onscroll = () =>{
    searchForm.classList.remove('active');
}