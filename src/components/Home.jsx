// src/component/Home.jsx

import React from "react";
import { Navbar } from "./Navbar";
import { Jumbotron } from "./Jumbotron";
import { Card } from "./Card";
import { Footer } from "./Footer";

// Armado de tarjetas

const cardData = [
    {
        title: "Card Title 1",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapiente esse necessitatibus neque.",
        imageUrl: "https://via.placeholder.com/500x325",
        buttonUrl: "#",
        buttonLabel: "Find Out More!"
    },
    {
        title: "Card Title 2",
        text: "Some quick example text to build on the card title and make up the bulk of the card's content.",
        imageUrl: "https://via.placeholder.com/500x325",
        buttonUrl: "#",
        buttonLabel: "Find Out More!"
    },
    {
        title: "Card Title 3",
        text: "Another example of card text to demonstrate reusability. Isn't this cool?",
        imageUrl: "https://via.placeholder.com/500x325",
        buttonUrl: "#",
        buttonLabel: "Find Out More!"
    },
    {
        title: "Card Title 4",
        text: "This is the last card. Props make React powerful and efficient. You are doing great!",
        imageUrl: "https://via.placeholder.com/500x325",
        buttonUrl: "#",
        buttonLabel: "Find Out More!"
    }
];


const Home = () => {
    return (
        <div>
            <Navbar />
            <div className="container">               
                <Jumbotron />
                <div className="row">
                
                    {cardData.map((card, index) => (
                        <div className="col-md-3 mb-4" key={index}>
                            <Card 
                                title={card.title}
                                text={card.text}
                                imageUrl={card.imageUrl}
                                buttonUrl={card.buttonUrl}
                                buttonLabel={card.buttonLabel}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Home;