type Props = {
    heading : string,
    count : number
}

function Box({heading,count} : Props) {
  return (
    <div>
      <h1>{heading} {count}</h1>
    </div>
  )
}

export default Box
