const text = document.querySelector("#colorText");
// console.log(text);

const color = document.querySelector("#colorPicker");
// console.log(color);
// console.log(typeof(color));  // object


// カラーピッカーを操作した時の一連の動作(colorBg関数)
const colorBg = () => {
    // console.log("colorBg関数が呼び出されました。");

    // 選択した色をbodyの背景色に設定
    document.body.style.backgroundColor = color.value;

    // 選択した色のカラーコードをテキストとして設定
    text.textContent = `カラーコード：${color.value}`;
}

// カラーピッカーが変更されたら、colorBg関数を発動
color.addEventListener("input", colorBg);