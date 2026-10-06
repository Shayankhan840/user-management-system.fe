import React from 'react'
import { Navlink } from 'react-router-dom';
const navbar = () => {
    return (
        <div>
            <nav>
                <div>
                    <h1>Notes</h1>
                </div>
                <div>
                    <div>
                        <Navlink to='/'>
                            Home
                        </Navlink>
                        <Navlink to='/dashboard'>
                            Dashboard
                        </Navlink>
                    </div>

                    <button>
                        logout
                    </button>
                </div>
            </nav>
        </div>
    )
}

export default navbar;