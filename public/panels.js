class panels {
    
    //ControlPanel is the HTML for the control panel state, ie the options bar at the top.
    static ControlPanel() {
        return (
            <section style={styles.optionsPanel} className="control-panel">
                
                {activeIndex !== State.menu && (
                    <button style={styles.backButton} onClick={() => {setActiveIndex(State.menu)}}>Return</button>
                )}

                <div style={styles.settingsWrapper}>
                    <button style={styles.settingsButton} onClick={toggleDropdown}>Settings</button>

                    {/* TODO make this do the things when visual update is started*/}
                    {isOpen && (
                        <ul style={styles.menuStyle}>
                            <li style={styles.itemStyle} onClick={() => setIsOpen(false)}>Action 1</li>
                            <li style={styles.itemStyle} onClick={() => setIsOpen(false)}>Action 2</li>
                            <li style={styles.itemStyle} onClick={() => setIsOpen(false)}>Action 3</li>
                        </ul>
                    )}
                </div>
            </section>
        );
    }
        
    //MenuPanel is the HTML for the menu state
    static MenuPanel() {
        resetLoginText();
        return (
            <section style={styles.menuPanel} className="menu-panel">

                <h2 style={styles.title}>Menu</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.login)}}>Login</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.createAccount)}}>create account</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.testState1)}}>Button list test</button>
            </section>
        );
    }
    
    static LoginPanel() {
        return (
            <form onSubmit={handleSubmitLogin}>
                <section style={styles.menuPanel} className="login-panel">

                    <h2 style={styles.title}>{loginText}</h2>

                    <label>
                        Username: <input
                            name="usernameInput"
                            value={loginForm.usernameInput}
                            onChange={updateLoginForm}
                        />
                    </label>

                    <label>
                        Password: <input
                            name="passwordInput"
                            type="password"
                            value={loginForm.passwordInput}
                            onChange={updateLoginForm}
                        />
                    </label>

                    <button type="submit" style={styles.playButton}onClick={() => {
                    }}>Login</button>
                </section>
            </form>
        );
    }
    
    static LoggedInUserPanel() {
        return (
            //TODO make a better way of remembering the current user than using userinput.username, which is cleared on every form submission.
            // TODO ^ This would require cookies
            <section style={styles.menuPanel} className="ValidLogin-panel">

                <h2 style={styles.title}>Logged in as {userInput.username}</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.listItem)}}>List New Item</button>
                <button style={styles.playButton} onClick={() => {setActiveIndex(State.viewItems)}}>Browse Items</button>
                <button style={styles.playButton} onClick={() => {setActiveIndex(State.viewReviews)}}>Browse Reviews</button>
            </section>
        );
    }
    
    static CreateAccountPanel() {
        return (                
            <form onSubmit={handleSubmitCreateAccount}>
                <section style={styles.menuPanel} className="CreateAccount-panel">
                    <h2 style={styles.title}>Create Account</h2>
                        <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                            <label>
                                Username: <input
                                    name="usernameInput"
                                    value={loginForm.usernameInput}
                                    onChange={updateLoginForm}
                                />
                            </label>
                                <section>   </section>
                            <label>
                                Password: <input
                                    name="passwordInput"
                                    type="password"
                                    value={loginForm.passwordInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>

                            <label>
                                Confirm Password: <input
                                    name="confirmPasswordInput"
                                    type="password"
                                    value={loginForm.confirmPasswordInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                First Name: <input
                                    name="firstNameInput"
                                    value={loginForm.firstNameInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                Last Name: <input
                                    name="lastNameInput"
                                    value={loginForm.lastNameInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                Email: <input
                                    name="emailInput"
                                    type="email"
                                    value={loginForm.emailInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                

                            <label>
                                Phone Number: <input
                                    name="phoneInput"
                                    type="tel"
                                    value={loginForm.phoneInput}
                                    onChange={updateLoginForm}
                                />
                            </label>

                                <section>   </section>
                                
                        </section>
                    <button type="submit" style={styles.playButton}>Create Account</button>
                </section>
            </form> 
        );
    }
    
    static ListItemPanel() {
        return (
            <form onSubmit={handleListItem}>
                <section style={styles.menuPanel} className="ListItem-panel">
                    <h2 style={styles.title}>List an Item</h2>
                        <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                            <label>
                                Title: <input
                                    name="title"
                                    type="text"
                                    value={itemForm.title}
                                    onChange={updateItemForm}
                                 />
                             </label>
                                <section>   </section>
                            <label>
                                Description: <input
                                    name="description"
                                    type="text"
                                    value={itemForm.description}
                                    onChange={updateItemForm}
                                />
                            </label>
                                <section>   </section>
                            <label>
                                Price: <input
                                    name="price"
                                    type="number"
                                    value={itemForm.price}
                                    onChange={updateItemForm}
                                />
                            </label>
                            <label>
                                Categories: <input
                                    name="categories"
                                    type="text"
                                    value={itemForm.categories}
                                    onChange={updateItemForm}
                                />
                            </label>
                            <section>   </section>
                    </section>
                    <button type="submit" style={styles.playButton}>List Item</button>
                <button type="button" style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Home</button>
                    </section>
                </form>    
        );
    }
    
    static UpdatePricePanel() {
        return (
            <form onSubmit={handleUpdatePrice}>
                <section style={styles.menuPanel} className="UpdatePrice-panel">
                    <h2 style={styles.title}>Change Price</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            New Price: <input
                                name="price"
                                type="number"
                                step="any"
                                value={updatePrice}
                                onChange={updatePriceForm}
                            />
                        </label>
                    </section>
                    <button type="submit" style={styles.playButton}>Change Price</button>
                </section>
            </form>    
        );
    }
    
    static AdvancedQueriesPanel() {
        return (
            <section style={styles.menuPanel} className="AdvancedQueries-panel">

                <h2 style={styles.title}>Advanced Queries</h2>

                <button style={styles.playButton} onClick={() => {}}>Query 1</button>

                <button style={styles.playButton} onClick={() => {}}>Query 2</button>

                <button style={styles.playButton} onClick={() => {}}>Query 3</button>
                
                <button style={styles.playButton} onClick={() => {}}>Query 4</button>

                <button style={styles.playButton} onClick={() => {}}>Query 5</button>

                <button style={styles.playButton} onClick={() => {}}>Query 6</button>
            </section>
        );
    }
    
    static AddCategoryPanel() {
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        return (
            <form onSubmit={handleAddCat}>
                <section style={styles.menuPanel} className="add-cat-panel">
                    <h2 style={styles.title}>add new category to {categoriesList}</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            New Category: <input
                                name="category"
                                value={changeCat}
                                onChange={updateSetCat}
                            />
                        </label>
                    </section>
                    <button type="submit" style={styles.playButton}>add new category</button>
                </section>
            </form>    
        );
    }
    
    static RemoveCategoryPanel() {
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        return (
            <form onSubmit={handleRemoveCat}>
                <section style={styles.menuPanel} className="add-cat-panel">
                    <h2 style={styles.title}>remove a category from {categoriesList}</h2>
                    <section style={{alignItems: 'flex-end', display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <label>
                            Removed Category: <input
                                name="category"
                                value={changeCat}
                                onChange={updateSetCat}
                            />
                        </label>
                    </section>
                    <button type="submit" style={styles.playButton}>remove the category</button>
                </section>
            </form>    
        );
    }
    
    static ViewItemPanel() {
        const localItem = items.getProductByID(pressedButtonID)
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        console.log("found categories of item: ", categoriesList);
        return (
            <section style={styles.menuPanel} className="View-Item-panel">

                <h2 style={styles.title}>{localItem.title}</h2>

                <p1 style={styles.subtitle}>{localItem.description}</p1>

                <p1 style={styles.subtitle}>Seller: {localItem.seller}</p1>

                <p1 style={styles.subtitle}>Price: {localItem.price}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localItem.datePosted}</p1>

                <p1 style={styles.subtitle}>Item Categories: {categoriesList}</p1>

                <button style={styles.playButton} onClick={() => {items.deleteProduct(pressedButtonID); setActiveIndex(State.userPage)}}>Purchase</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.reviewItem)}}>Leave A Review</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </section>
        );
    }
    
    static ViewYourItemPanel() {
        let localItem = items.getProductByID(pressedButtonID)
        const categoriesList = items.findCategoriesByProduct(pressedButtonID).join("\n");
        return (
            <section style={styles.menuPanel} className="View-Item-panel">

                <h2 style={styles.title}>{localItem.title}</h2>

                <p1 style={styles.subtitle}>{localItem.description}</p1>

                <p1 style={styles.subtitle}>Price: {localItem.price}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localItem.datePosted}</p1>

                <p1 style={styles.subtitle}>Item Categories: {categoriesList}</p1>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.updateItemPrice)}}>Update Price</button>

                <button style={styles.playButton} onClick={() => {items.deleteProduct(pressedButtonID); setActiveIndex(State.userPage)}}>Delete Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.addCatToItem)}}>Add Category To Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.removeCatFromItem)}}>Remove Category from Item</button>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </section>
        );
    }

    //TODO: item purchase tied to each item page
    static PurchaseItemPanel() {
        return (
            <section style={styles.menuPanel} className="PurchaseItem-panel">

                <h2 style={styles.title}>Purchase [item name]</h2>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Add to Cart</button>
            </section>
        );
    }

    //TODO: needs to display all items
    static ViewItemsPanel() {
        const buttonList = popbuttionListWithItems();
        return (
            <section style={styles.menuPanel} className="ViewItems-panel">

                <h2 style={styles.title}>Currently Listed Items</h2>
                {buttonList.map((button) => (
                    <button key={button.id} style={styles.playButton} onClick={button.onClick}>
                        {button.label}
                    </button>
                ))}
            </section>
        );
    }
    
    static ReviewItemPanel() {
        return (
            <form onSubmit={handleReview}>
                <section style={styles.menuPanel} className="ReviewItem-panel">

                    <h2 style={styles.title}>Input Review Information</h2>

                    <label>
                        Review Title: <input
                            name="revTitle"
                            value={reviewForm.revTitle}
                            onChange={updateRevForm}
                        />
                    </label>

                    <label>
                        Review Text: <input
                            name="revText"
                            value={reviewForm.revText}
                            onChange={updateRevForm}
                        />
                    </label>
                    <label>
                        Rating (1-10): <input
                            name="rating"
                            value={reviewForm.rating}
                            onChange={updateRevForm}
                        />
                    </label>

                    <button type="submit" style={styles.playButton}onClick={() => {handleRevSubmit()}}>Submit Review</button>
                </section>
            </form>
        );
    }
    
    static ViewReviewPanel() {
        let localReview = reviews.getReview(pressedButtonID, reviewForm.poster)
        return (
            <section style={styles.menuPanel} className="View-Review-panel">

                <h2 style={styles.title}>{localReview.revTitle}</h2>

                <p1 style={styles.subtitle}>{localReview.revText}</p1>

                <p1 style={styles.subtitle}>Reviwer: {localReview.poster}</p1>

                <p1 style={styles.subtitle}>Rating: {localReview.rating}</p1>

                <p1 style={styles.subtitle}>Date Posted: {localReview.datePosted}</p1>

                <button style={styles.playButton} onClick={() => {setActiveIndex(State.userPage)}}>Return</button>
            </section>
        );
    }
    
    static ViewReviewsPanel() {
        const revList = popRevList();
        return (
            <section style={styles.menuPanel} className="ViewReviews-panel">

                <h2 style={styles.title}>Current Reviews</h2>
                {revList.map((button) => (
                    <button key={button.id} style={styles.playButton} onClick={button.onClick}>
                        {button.label}
                    </button>
                ))}
            </section>
        );
    }
    
    //TODO: this is just in case something goes wrong, probably not necessary
    function FailurePanel() {
        return (
            <section style={styles.menuPanel} className="Failure-panel">

            <h2 style={styles.title}>Something went wrong :/</h2>
            <button style={styles.playButton} onClick={() => {setActiveIndex(State.menu)}}>Home</button>
            </section>
        );
    }
    
}

window.panels = panels;
globalThis.panels = panels;
