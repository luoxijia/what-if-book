/* What If… — Interactive Picture Book */

const book = document.getElementById("book");

// 原始图片名称
const images = {
    cover: "what if_圆窗无十字_分层.jpg",
    back: "封底_纯背景.jpg",

    spreads: [
        "小鼹鼠绘本p2-p3_童真大字版.jpg",
        "小鼹鼠绘本p4-p5cmyk_童真大字版.jpg",
        "小鼹鼠绘本p6-p7_童真大字版.jpg",
        "小鼹鼠绘本p8-p9_副本_童真大字版.jpg",
        "小鼹鼠绘本p10-p11_童真大字版.jpg",
        "小鼹鼠绘本p12-p13_童真大字版.jpg",
        "小鼹鼠绘本p14-p15_童真大字版_v3.jpg",
        "小鼹鼠绘本p16-p17_童真大字版.jpg"
    ]
};

const pages = [];

function imagePath(name) {
    return "images/" + encodeURIComponent(name);
}

// 创建单页
function addPage(file, side = "single", hard = false) {
    const page = document.createElement("div");
    page.className = "page";

    if (hard) {
        page.dataset.density = "hard";
    }

    const content = document.createElement("div");

    content.style.position = "relative";
    content.style.width = "100%";
    content.style.height = "100%";
    content.style.overflow = "hidden";
    content.style.backgroundColor = "#fff9eb";

    if (file) {
        const img = document.createElement("img");

        img.src = imagePath(file);
        img.draggable = false;

        img.style.position = "absolute";
        img.style.height = "100%";
        img.style.maxWidth = "none";
        img.style.objectFit = "fill";

        if (side === "left") {
            img.style.width = "200%";
            img.style.left = "0";
        } else if (side === "right") {
            img.style.width = "200%";
            img.style.left = "-100%";
        } else {
            img.style.width = "100%";
            img.style.left = "0";
        }

        img.onerror = () => {
            console.error("Image not found:", file);
        };

        content.appendChild(img);
    }

    page.appendChild(content);
    book.appendChild(page);
    pages.push(page);
}


// P01 圆形镂空封面
addPage(images.cover, "single", true);



// P02 橡果灯装饰
addPage("xiangguo.jpg");
pages[0].classList.add("die-cut");
pages[1].classList.add("die-cut", "die-cut-back");


// P03 帐篷扉页
addPage("What if_扉页_拷贝.jpg");

// P04 鼹鼠与脚印
addPage("jiaoyin.jpg");

// P05 书名扉页
addPage("What if_扉页_加强光晕 拷贝.jpg");

// P06–21 八个正文跨页
images.spreads.forEach(file => {
    addPage(file, "left");
    addPage(file, "right");
});

// P22–23 橡果灯装饰
addPage("xiangguo.jpg");
addPage("xiangguo.jpg");

// P24 封底
addPage(images.back, "single", true);

// 初始化翻页系统
const pageFlip = new St.PageFlip(book, {
    width: 450,
    height: 550,

    size: "stretch",

    minWidth: 120,
    maxWidth: 540,

    minHeight: 147,
    maxHeight: 660,

    showCover: true,
    usePortrait: false,

    drawShadow: true,
    maxShadowOpacity: 0.25,

    flippingTime: 900,
    useMouseEvents: true,
    mobileScrollSupport: false,

    showPageCorners: true,
    autoSize: true
});

// 更新页码
function updatePageNumber() {
    const current = pageFlip.getCurrentPageIndex();
    const total = pageFlip.getPageCount();
    book.classList.toggle("is-cover", current === 0);
book.classList.toggle("is-back", current === total - 1);


    const label = document.getElementById("page-number");

    if (current === 0) {
    label.textContent = "Cover";
} else if (current === total - 1) {
    label.textContent = "Back Cover";
} else {
    const left = String(current + 1).padStart(2, "0");
    const right = String(current + 2).padStart(2, "0");

    if (pageFlip.getOrientation() === "portrait") {
        label.textContent = `${left} / ${total}`;
    } else {
        label.textContent = `${left} – ${right} / ${total}`;
    }
}


    document.getElementById("prev").disabled =
        current === 0;

    document.getElementById("next").disabled =
        current === total - 1;
}

pageFlip.on("init", updatePageNumber);
pageFlip.on("flip", updatePageNumber);

pageFlip.loadFromHTML(pages);

updatePageNumber();

// 翻页按钮
document.getElementById("next").addEventListener("click", () => {
    pageFlip.flipNext("bottom");
});

document.getElementById("prev").addEventListener("click", () => {
    pageFlip.flipPrev("bottom");
});

// 返回封面
document.getElementById("first").addEventListener("click", () => {
    pageFlip.turnToPage(0);
    updatePageNumber();
});

// 键盘控制
document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") {
        pageFlip.flipNext("bottom");
    }

    if (event.key === "ArrowLeft") {
        pageFlip.flipPrev("bottom");
    }
});

// 全屏阅读
document.getElementById("fullscreen").addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }

        pageFlip.update();
    } catch (error) {
        console.log("Fullscreen unavailable", error);
    }
});
