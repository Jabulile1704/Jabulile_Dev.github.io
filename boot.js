/* show the boot screen once per visit */
try{if(sessionStorage.jmBoot)document.getElementById('boot').className='boot off';sessionStorage.jmBoot=1}catch(e){}
