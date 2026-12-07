import { useState } from 'react'

function Button() {
  const [count, setCount] = useState(0)
  const handleBtnClick = () => setCount((count) => count + 1)

    return (
        <>
            <section id="center">
                <button
                    type="button"
                    className="counter"
                    onClick={() => setCount((count) => count + 1)}
                >
                    Counter {count}
                </button>
            </section>
        </>
    );
}