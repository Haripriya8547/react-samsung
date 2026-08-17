import { Button } from "react-bootstrap";
import "./Banner.css"
function Banner(){
    return (
<>
 <div className="banner">
            <div className="col p-5">
                <div className="card-2">
                    <img src="//images.samsung.com/is/image/samsung/assets/in/home/HOME_Feature-KV_Galaxy-S26-Series_PC_1440x810_LTR.jpg?$1440_N_JPG$"
                        alt=""/>
                    <div className="card-content">
                        <a href="#">learn more</a>
                        <Button>Buy</Button>
                    </div>
                </div>
            </div>
        </div>
</>
    )
}
export default Banner;