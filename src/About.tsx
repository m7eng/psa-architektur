
import { Col, Row, } from "react-bootstrap";
import "./About.css";
import Header from "./Header";
import Footer from "./Footer";
import Aboutcard from "./components/Aboutcard";
import Blackcontent from "./components/Blackcontent";
import avatar1 from "./assets/avatar1.png"
import avatar2 from "./assets/avatar2.png";
import avatar3 from "./assets/avatar3.png";
import building from "./assets/building1.png"


function About() {

    return (
        <>
            <Row className="mt-5 mb-5">
                <Header />
            </Row>

            <Row className="home-font">
                <Col className="aboutcard  mb-2" >
                    <Aboutcard name="Max Mustermann" avatar={avatar1} />
                </Col>
                <Col md={4} className="aboutcard  mb-2">
                    <Aboutcard name="Erika Musterfrau" avatar={avatar2} />
                </Col>
                <Col md={4} className="aboutcard mb-2 ">
                    <Aboutcard name="Peter Mustermann" avatar={avatar3} />
                </Col>
            </Row>

            <Row className="center-content">
                <Blackcontent title = "Über uns" image={building} text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde officia natus neque voluptates! Illum quis deserunt, vel ab id fugit rerum iste consequuntur facilis dignissimos inventore perferendis quisquam pariatur modi impedit explicabo, neque architecto est, nobis totam? Natus beatae labore voluptate earum explicabo ullam molestias facilis iusto doloribus voluptatibus. In incidunt veritatis, excepturi eligendi quod autem quaerat necessitatibus tenetur praesentium aliquid a consectetur reiciendis fuga rerum quas minus quia, nulla vitae voluptatibus qui iste harum adipisci sed! Illo vel quis, minus perferendis id animi dicta ipsum assumenda excepturi modi minima nemo quod non cupiditate a maxime fugiat! Consequatur, repellendus rem saepe ut aliquid deserunt deleniti velit recusandae magnam praesentium molestiae numquam quam sint veritatis expedita laborum sit porro ab. Ratione dicta commodi quasi maxime officiis rerum dolores natus consequatur architecto ad. Ipsam accusamus quod nobis, earum aspernatur est veritatis perferendis mollitia assumenda, repellat deleniti, tempora natus quae! Voluptatem molestiae deleniti tempora nihil tempore voluptate quos et quam eos labore perferendis, earum laboriosam, inventore consequuntur cupiditate. Error quas vel blanditiis magnam, sequi esse unde facilis atque doloribus similique amet itaque odit, soluta, beatae obcaecati asperiores ipsam laborum officiis nemo totam. Minima obcaecati vel nam blanditiis sunt aspernatur optio veniam repellat omnis!" />
            </Row>

            <Row style={{ minHeight: "50vh" }}></Row>

            <Row className="mt-5">
                <Footer />
            </Row>

        </>
    );
}
export default About;
