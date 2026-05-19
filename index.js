//part 1

const MainEl = document.querySelector('main');

MainEl.style.backgroundColor = 'var(--main-bg)';

MainEl.innerHTML = '<h1>DOM Manipulation</h1>.';

MainEl.classList.add('flex-ctr');

// part 2

const topMenuEl = document.querySelector('nav');

topMenuEl.style.height = '100%';

topMenuEl.style.backgroundColor = 'var(--top-menu-bg)';

topMenuEl.classList.add('flex-around');

//part 3

// Menu data structure

var menuLinks = [

  { text: 'about', href: '/about' },

  { text: 'catalog', href: '/catalog' },

  { text: 'orders', href: '/orders' },

  { text: 'account', href: '/account' },

];

for(let link of menuLinks){
 const a = document.createElement("a");
 a.textContent = link.text;
 a.href = link.href;
 topMenuEl.appendChild(a);


}




