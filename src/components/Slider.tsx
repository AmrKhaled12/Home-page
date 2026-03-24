// import '../style/mainComponent/Slider.css';
// export default function Slider() {
//     return (
//         <>
//         <div className="container">
//   <div className="rectangle-2"></div>
//   <img className="chatgpt-image-feb-21-2026-04_57_09-pm-1" src="/Images/slider_1.png"></img>
//   <div className="frame-2">
//     <img className="chatgpt-image-feb-26-2026-12_08_00-am-1" src="/Images/slider_2.png"></img>
//   </div>
//   <div className="frame-3">
//     <img className="red-hero-1" src="/Images/slider_3.png" alt="" />
//   </div>
//   {/* <div className="mask-group">
//     <img className='mask' src="/Images/slider_background.png" alt="" />
//     <div className="image"></div>
//   </div>
//   <div className="mask-group_01">
//     <img className='mask_01' src="/Images/slider_background.png" alt="" />
//     <div className="image_01"></div>
//   </div> */}
//   <img className='back' src="/Images/back.png" alt="" />
//   <img className='back_01' src="/Images/arrow.png" alt="" />
// </div>
//         </>
//     )
// }


import '../style/mainComponent/Slider.css';

export default function Slider() {
  return (
    <div className="slider-wrapper">

      {/* الصورة الوسطى الرئيسية */}
      <img
        className="slider-main-image"
        src="/Images/slider_1.png"
        alt="slider main"
      />

      {/* الصورة اليسرى */}
      <div className="slider-side-card slider-side-card--left">
        <img src="/Images/slider_2.png" alt="slider left" />
      </div>

      {/* الصورة اليمنى */}
      <div className="slider-side-card slider-side-card--right">
        <img src="/Images/Frame_4.png" alt="slider right" />
      </div>

      {/* أزرار التنقل */}
      <img className="slider-nav-btn slider-nav-btn--prev" src="/Images/back.png" alt="prev" />
      <img className="slider-nav-btn slider-nav-btn--next" src="/Images/arrow.png" alt="next" />

    </div>
  );
}