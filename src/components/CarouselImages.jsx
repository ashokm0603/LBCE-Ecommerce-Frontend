const CarouselImages = (props) => {
  return (
    <div className="flex justify-evenly items-center">
      {props.data.map((imageSrc)=>(
        <img src={imageSrc} style={{ borderRadius:"10px",height:"250px", width:"200px"}} alt="" />
      ))}
    </div>
  )
}

export default CarouselImages
