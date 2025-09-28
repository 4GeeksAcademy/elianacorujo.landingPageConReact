// src/js/component/Card.js
import React from "react";
import PropTypes from "prop-types"; // Importamos PropTypes

export const Card = (props) => {
    return (
        <div className="card text-center h-100">
            <img src={props.imageUrl} className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{props.title}</h5>
                <p className="card-text">{props.text}</p>
            </div>
            <div className="card-footer">
                <a href={props.buttonUrl} className="btn btn-primary">{props.buttonLabel}</a>
            </div>
        </div>
    );
};

// Buenas prácticas: definir los tipos de las props
// Esto ayuda a prevenir errores.
Card.propTypes = {
    imageUrl: PropTypes.string,
    title: PropTypes.string,
    text: PropTypes.string,
    buttonUrl: PropTypes.string,
    buttonLabel: PropTypes.string
};