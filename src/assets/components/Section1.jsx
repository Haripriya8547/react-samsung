
import { Button } from "react-bootstrap"
import "./Section1.css"

function Section1(){
    return (
        <>
        <div className="hero">
        <div className="left">
            <h2>Galaxy Unpacked</h2>

            <div className="image-box">
                <img src="//images.samsung.com/is/image/samsung/assets/in/2026-7/HOME-f2h26_invitation-KV_Preview_MO_720x1248.jpg?imwidth=360, //images.samsung.com/is/image/samsung/assets/in/2026-7/HOME-f2h26_invitation-KV_Preview_MO_720x1248.jpg?imwidth=720 1.5x"
                    alt="Galaxy Unpacked"/>
            </div>

            <div className="play-btn">
                ▶
            </div>
        </div>


        <div className="right">

            <h1>Galaxy Unpacked</h1>

            <p className="date">
                Jul. 22, 2026 at 6:30 PM IST 
                Live on Samsung.com
            </p>

            <div className="timer">

                <div className="time">
                    <span>01</span>
                    <small>DAY</small>
                </div>

                <div className="colon">:</div>

                <div className="time">
                    <span>00</span>
                    <small>HOUR</small>
                </div>

                <div className="colon">:</div>

                <div className="time">
                    <span>11</span>
                    <small>MINUTES</small>
                </div>

                <div className="colon">:</div>

                <div className="time">
                    <span>53</span>
                    <small>SECONDS</small>
                </div>

            </div>

            <Button>Pre-reserve now</Button>

        </div>
        </div>
        </>
    )
}

export default Section1;


//