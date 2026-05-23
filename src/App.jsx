import { useState } from "react";

export default function App() {

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [state, setState] = useState("q0");
  const [mode, setMode] = useState("mealy");

  const mealyTransitions = {
  q0: {
    hello: {
      next: "q1",
      output: "👋 Hello User!"
    }
  },

  q1: {
    help: {
      next: "q2",
      output: "🛠 How can I help you?"
    },

    bye: {
      next: "q0",
      output: "👋 Goodbye!"
    }
  },

  q2: {

  order: {
    next: "q3",
    output: "📦 Please enter your order ID"
  },

  payment: {
    next: "q4",
    output: "💳 Payment Support Activated"
  },

  feedback: {
    next: "q4",
    output: "⭐ Feedback Section Opened"
  }

},

  q3: {
    status: {
      next: "q4",
      output: "🚚 Tracking your order..."
    }
  }
};

const mooreTransitions = {
  q0: {
    hello: "q1"
  },

  q1: {
    help: "q2",
    bye: "q0"
  },

  q2: {
  order: "q3",
  payment: "q4",
  feedback: "q4"
},

  q3: {
    status: "q4"
  }
};

const mooreOutputs = {
  q0: "STATE: Idle",
  q1: "STATE: Greeting Activated",
  q2: "STATE: Help Activated",
  q3: "STATE: Order Processing",
  q4: "STATE: Tracking Activated"
};

  const sendMessage = () => {

    const word = input.toLowerCase();

    let reply = "❌ Invalid sequence";
    let nextState = "qDead";
    

    if (mode === "mealy") {

  const transition = mealyTransitions[state]?.[word];

  if (transition) {
    nextState = transition.next;
    reply = transition.output;
  }

} else {

  const next = mooreTransitions[state]?.[word];

  if (next) {
    nextState = next;
    reply = mooreOutputs[next];
  }

}

    setMessages([
      ...messages,
      { sender: "user", text: input },
      { sender: "bot", text: reply }
    ]);

    setState(nextState);
    setInput("");
  };
  const states = ["q0", "q1", "q2", "q3", "q4", "qDead"];

  return (
    
    <div
      style={{
        background: "#020617",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
        fontFamily: "Arial"
      }}
    >

      <h1 style={{ color: "#22d3ee" }}>
        Moore & Mealy Chatbot
      </h1>
      <div style={{ marginBottom: "20px" }}>

  <button
    onClick={() => setMode("mealy")}
    style={{
      padding: "10px 20px",
      marginRight: "10px",
      background:
        mode === "mealy"
          ? "#06b6d4"
          : "#374151",

      border: "none",
      borderRadius: "10px",
      color: "white"
    }}
  >
    Mealy Machine
  </button>

  <button
    onClick={() => setMode("moore")}
    style={{
      padding: "10px 20px",
      background:
        mode === "moore"
          ? "#a855f7"
          : "#374151",

      border: "none",
      borderRadius: "10px",
      color: "white"
    }}
  >
    Moore Machine
  </button>

</div>

      <h2>
        Current State:
        <span style={{ color: "#4ade80" }}>
          {" "}{state}
        </span>
      </h2>
      <div
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
    flexWrap: "wrap"
  }}
>

  {states.map((s) => (

    <div
      key={s}
      style={{
        width: "80px",
        height: "80px",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          state === s
            ? "#06b6d4"
            : "#1e293b",

        border:
          state === s
            ? "4px solid white"
            : "2px solid gray",

        fontWeight: "bold",
        boxShadow:
          state === s
            ? "0 0 20px cyan"
            : "none"
      }}
    >
      {s}
    </div>

  ))}

</div>

      <div
        style={{
          background: "#111827",
          padding: "20px",
          borderRadius: "15px",
          marginTop: "20px",
          height: "400px",
          overflowY: "auto"
        }}
      >

        {messages.map((msg, index) => (

          <div
            key={index}
            style={{
              background:
                msg.sender === "user"
                  ? "#0891b2"
                  : "#374151",

              padding: "10px",
              borderRadius: "10px",
              marginBottom: "10px",
              width: "fit-content",
              maxWidth: "70%"
            }}
          >
            {msg.text}
          </div>

        ))}

      </div>

      <div style={{ marginTop: "20px" }}>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type keyword..."
          style={{
            padding: "12px",
            width: "300px",
            borderRadius: "10px",
            border: "none",
            marginRight: "10px"
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "12px 20px",
            background: "#06b6d4",
            border: "none",
            borderRadius: "10px",
            color: "white",
            fontWeight: "bold"
          }}
        >
          Send
        </button>
        <button
  onClick={() => {
    setMessages([]);
    setState("q0");
  }}
  style={{
    padding: "12px 20px",
    background: "#ef4444",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    marginLeft: "10px"
  }}
>
  Reset
</button>

      </div>
      <div
  style={{
    marginTop: "30px",
    background: "#111827",
    padding: "20px",
    borderRadius: "15px"
  }}
>

  <h2 style={{ color: "#22d3ee" }}>
    Transition Table
  </h2>

  <table
    style={{
      width: "100%",
      marginTop: "15px",
      borderCollapse: "collapse"
    }}
  >

    <thead>

      <tr>

        <th style={{ border: "1px solid gray", padding: "10px" }}>
          Current State
        </th>

        <th style={{ border: "1px solid gray", padding: "10px" }}>
          Input
        </th>

        <th style={{ border: "1px solid gray", padding: "10px" }}>
          Next State
        </th>

      </tr>

    </thead>

    <tbody>

      <tr>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q0</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>hello</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q1</td>
      </tr>

      <tr>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q1</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>help</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q2</td>
      </tr>

      <tr>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q2</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>order</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q3</td>
      </tr>

      <tr>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q3</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>status</td>
        <td style={{ border: "1px solid gray", padding: "10px" }}>q4</td>
      </tr>

    </tbody>

  </table>

</div>

      <p style={{ marginTop: "30px", color: "#94a3b8" }}>
        Try:
        hello → help → order → status
      </p>

    </div>
  );
}