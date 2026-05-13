function resumes(opt){
    var option = opt;
    
    if(option==='open'){
        
        document.getElementById("resume").style.visibility = "visible";
        
    }
    else if(option==='close'){
        
        document.getElementById("resume").style.visibility = 'hidden';
    }
}