const move =document.querySelector(".Books"),
firstImg=move.querySelectorAll("Img")[0];
arrowIcons =document.querySelectorAll(".button1");
let isDragStart=false,prevPageX,prevScrollLeft;
let firstImgWidth=firstImg.clientWidth+26;
arrowIcons.forEach(icon => {
icon.addEventListener("click", () => {
    move.scrollLeft+=icon.id=="left"? -firstImgWidth:firstImgWidth
})
});
const dragStart= (e) =>{
    isDragStart=true;
    prevPageX=e.pageX;
    prevScrollLeft=move.scrollLeft;
}
const dragging=(e) => {
    if(!isDragStart) return;
    e.preventDefault();
    let positionDiff=e.pageX - prevPageX; 
    move.scrollLeft=prevScrollLeft - positionDiff;
}
const dragStop = () =>{
    isDragStart=false;
}
move.addEventListener("mousedown",dragStart);
move.addEventListener("mousemove",dragging);
move.addEventListener("mouseup",dragStop);







{
const move =document.querySelector(".Books1"),
firstImg=move.querySelectorAll("Img")[0];
arrowIcons =document.querySelectorAll(".button2");
let isDragStart=false,prevPageX,prevScrollLeft;
let firstImgWidth=firstImg.clientWidth+26;
arrowIcons.forEach(icon => {
icon.addEventListener("click", () => {
    move.scrollLeft+=icon.id=="left1"? -firstImgWidth:firstImgWidth
})
});
const dragStart= (e) =>{
    isDragStart=true;
    prevPageX=e.pageX;
    prevScrollLeft=move.scrollLeft;
}
const dragging=(e) => {
    if(!isDragStart) return;
    e.preventDefault();
    let positionDiff=e.pageX - prevPageX; 
    move.scrollLeft=prevScrollLeft - positionDiff;
}
const dragStop = () =>{
    isDragStart=false;
}
move.addEventListener("mousedown",dragStart);
move.addEventListener("mousemove",dragging);
move.addEventListener("mouseup",dragStop);
}




{
    const move =document.querySelector(".Books2"),
    firstImg=move.querySelectorAll("Img")[0];
    arrowIcons =document.querySelectorAll(".button3");
    let isDragStart=false,prevPageX,prevScrollLeft;
    let firstImgWidth=firstImg.clientWidth+26;
    arrowIcons.forEach(icon => {
    icon.addEventListener("click", () => {
        move.scrollLeft+=icon.id=="left1"? -firstImgWidth:firstImgWidth
    })
    });
    const dragStart= (e) =>{
        isDragStart=true;
        prevPageX=e.pageX;
        prevScrollLeft=move.scrollLeft;
    }
    const dragging=(e) => {
        if(!isDragStart) return;
        e.preventDefault();
        let positionDiff=e.pageX - prevPageX; 
        move.scrollLeft=prevScrollLeft - positionDiff;
    }
    const dragStop = () =>{
        isDragStart=false;
    }
    move.addEventListener("mousedown",dragStart);
    move.addEventListener("mousemove",dragging);
    move.addEventListener("mouseup",dragStop);
    }



    {
        const move =document.querySelector(".Books3"),
        firstImg=move.querySelectorAll("Img")[0];
        arrowIcons =document.querySelectorAll(".button4");
        let isDragStart=false,prevPageX,prevScrollLeft;
        let firstImgWidth=firstImg.clientWidth+26;
        arrowIcons.forEach(icon => {
        icon.addEventListener("click", () => {
            move.scrollLeft+=icon.id=="left1"? -firstImgWidth:firstImgWidth
        })
        });
        const dragStart= (e) =>{
            isDragStart=true;
            prevPageX=e.pageX;
            prevScrollLeft=move.scrollLeft;
        }
        const dragging=(e) => {
            if(!isDragStart) return;
            e.preventDefault();
            let positionDiff=e.pageX - prevPageX; 
            move.scrollLeft=prevScrollLeft - positionDiff;
        }
        const dragStop = () =>{
            isDragStart=false;
        }
        move.addEventListener("mousedown",dragStart);
        move.addEventListener("mousemove",dragging);
        move.addEventListener("mouseup",dragStop);
        }




        {
            const move =document.querySelector(".Books4"),
            firstImg=move.querySelectorAll("Img")[0];
            arrowIcons =document.querySelectorAll(".button5");
            let isDragStart=false,prevPageX,prevScrollLeft;
            let firstImgWidth=firstImg.clientWidth+26;
            arrowIcons.forEach(icon => {
            icon.addEventListener("click", () => {
                move.scrollLeft+=icon.id=="left1"? -firstImgWidth:firstImgWidth
            })
            });
            const dragStart= (e) =>{
                isDragStart=true;
                prevPageX=e.pageX;
                prevScrollLeft=move.scrollLeft;
            }
            const dragging=(e) => {
                if(!isDragStart) return;
                e.preventDefault();
                let positionDiff=e.pageX - prevPageX; 
                move.scrollLeft=prevScrollLeft - positionDiff;
            }
            const dragStop = () =>{
                isDragStart=false;
            }
            move.addEventListener("mousedown",dragStart);
            move.addEventListener("mousemove",dragging);
            move.addEventListener("mouseup",dragStop);
            }

            {
                const move =document.querySelector(".Books5"),
                firstImg=move.querySelectorAll("Img")[0];
                arrowIcons =document.querySelectorAll(".button6");
                let isDragStart=false,prevPageX,prevScrollLeft;
                let firstImgWidth=firstImg.clientWidth+26;
                arrowIcons.forEach(icon => {
                icon.addEventListener("click", () => {
                    move.scrollLeft+=icon.id=="left1"? -firstImgWidth:firstImgWidth
                })
                });
                const dragStart= (e) =>{
                    isDragStart=true;
                    prevPageX=e.pageX;
                    prevScrollLeft=move.scrollLeft;
                }
                const dragging=(e) => {
                    if(!isDragStart) return;
                    e.preventDefault();
                    let positionDiff=e.pageX - prevPageX; 
                    move.scrollLeft=prevScrollLeft - positionDiff;
                }
                const dragStop = () =>{
                    isDragStart=false;
                }
                move.addEventListener("mousedown",dragStart);
                move.addEventListener("mousemove",dragging);
                move.addEventListener("mouseup",dragStop);
                }



                {
                    const move =document.querySelector(".Books6"),
                    firstImg=move.querySelectorAll("Img")[0];
                    arrowIcons =document.querySelectorAll(".button7");
                    let isDragStart=false,prevPageX,prevScrollLeft;
                    let firstImgWidth=firstImg.clientWidth+26;
                    arrowIcons.forEach(icon => {
                    icon.addEventListener("click", () => {
                        move.scrollLeft+=icon.id=="left1"? -firstImgWidth:firstImgWidth
                    })
                    });
                    const dragStart= (e) =>{
                        isDragStart=true;
                        prevPageX=e.pageX;
                        prevScrollLeft=move.scrollLeft;
                    }
                    const dragging=(e) => {
                        if(!isDragStart) return;
                        e.preventDefault();
                        let positionDiff=e.pageX - prevPageX; 
                        move.scrollLeft=prevScrollLeft - positionDiff;
                    }
                    const dragStop = () =>{
                        isDragStart=false;
                    }
                    move.addEventListener("mousedown",dragStart);
                    move.addEventListener("mousemove",dragging);
                    move.addEventListener("mouseup",dragStop);
                    }


                    {
                        const move =document.querySelector(".Books7"),
                        firstImg=move.querySelectorAll("Img")[0];
                        arrowIcons =document.querySelectorAll(".button8");
                        let isDragStart=false,prevPageX,prevScrollLeft;
                        let firstImgWidth=firstImg.clientWidth+26;
                        arrowIcons.forEach(icon => {
                        icon.addEventListener("click", () => {
                            move.scrollLeft+=icon.id=="left1"? -firstImgWidth:firstImgWidth
                        })
                        });
                        const dragStart= (e) =>{
                            isDragStart=true;
                            prevPageX=e.pageX;
                            prevScrollLeft=move.scrollLeft;
                        }
                        const dragging=(e) => {
                            if(!isDragStart) return;
                            e.preventDefault();
                            let positionDiff=e.pageX - prevPageX; 
                            move.scrollLeft=prevScrollLeft - positionDiff;
                        }
                        const dragStop = () =>{
                            isDragStart=false;
                        }
                        move.addEventListener("mousedown",dragStart);
                        move.addEventListener("mousemove",dragging);
                        move.addEventListener("mouseup",dragStop);
                        }

















                       