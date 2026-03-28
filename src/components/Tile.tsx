import React from 'react';
import "./Tile.css";
import { Row } from 'react-bootstrap';

function Tile(props: any) {

    return (
        <div className="col-md-6  col-lg-3 mb-4">
            <a href={props.link} className="tile">
                <div className="tile-background" style={{ backgroundImage: `url(${props.image})` }}></div>

                <div className="tile-text p-1">{props.text}</div>

            </a>
        </div>
    );
};

export default Tile;