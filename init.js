const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
      .then(() => {
      console.log("Connection successful");
      })
      .catch((err) => console.log(err));

async function main() {
      await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
      {
            from: "Arisha",
            to: "Danish",
            message: "Have you completed the form?",
            created_at: new Date()
      },
      {
            from: "Kabir",
            to: "Mehak",
            message: "Don’t forget the meeting at 3 PM.",
            created_at: new Date()
      },
      {
            from: "Sameer",
            to: "Laiba",
            message: "I’ll send you the PDF after lunch.",
            created_at: new Date()
      },
      {
            from: "Rania",
            to: "Fahad",
            message: "Thanks for the help yesterday!",
            created_at: new Date()
            },
      {
            from: "Taha",
            to: "Hiba",
            message: "Let’s practice for the quiz together.",
            created_at: new Date()
      },
      {
            from: "Yusra",
            to: "Noman",
            message: "The teacher changed the timetable.",
            created_at: new Date()
      },
      {
            from: "Adeel",
            to: "Iqra",
            message: "Can you bring my charger tomorrow?",
            created_at: new Date()
      },
      {
            from: "Hassan",
            to: "Mariam",
            message: "The new cafe opened today!",
            created_at: new Date()
      },
      {
            from: "Zayan",
            to: "Neha",
            message: "I’ll call you in 10 minutes.",
            created_at: new Date()
      },
      {
            from: "Samiya",
            to: "Omar",
            message: "Your parcel has arrived.",
            created_at: new Date()
      }
]
Chat.insertMany(allChats);
