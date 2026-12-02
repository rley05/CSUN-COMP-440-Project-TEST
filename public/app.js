//Text Lines that need to be remembered across states
let errorText = "Error: no matching state";

//userInput is an object that holds the user input for later use
let userInput = {
    username: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
};

let listItemInput = {
    title: '',
    description: '',
    price: '',
    //Other qualifiers are automatically assigned
}

// #region functions-tools
//performs math operation on NNNpx format strings by unpacking the int, performing the operation, and repacking it.
function pxStringHandler(pxVal, operation) {
    const numVal = parseInt(pxVal, 10);
    let result = operation(numVal);
    return result + 'px';
}
//#endregion

//I left all the states from BG
const styles = {
    appShell: {
        minHeight: '100vh',
        maxHeight: '99%',
        maxWidth: '99%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        boxSizing: 'border-box',
        width: '100%',
    },

    // #region items first used in the control panel
    //style for control panel element, which holds and spaces other items
    optionsPanel: {
        width: '100%',
        maxWidth: '99%',
        minHeight: '20%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: '12px',
        marginBottom: '5px',
    },

    //style for the settings buttion
    settingsButton: {
        width: "80px",
        get height() { return this.width; },
        get minWidth() { return this.width; },
        get minHeight() { return this.width; },
        padding: '10px',
        fontSize: '1rem',
        marginLeft: 'auto',
        marginTop: '10px'
    },

    settingsWrapper: {
        position: 'relative',
        marginLeft: 'auto',
    },

    menuStyle: {
        position: 'absolute',  
        top: '100%',
        left: 0,
        zIndex: 10,           
        width: '80px',
        boxSizing: 'border-box',
        margin: 0,
        padding: 0,
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    },

    itemStyle: {
        width: '100%',
        boxSizing: 'border-box',
        padding: '8px 8px',
        cursor: 'pointer',
        display: 'block',
    },

    //style for the back button
    backButton: {
        width: "80px",
        get height() { return this.width; },
        get minWidth() { return this.width; },
        get minHeight() { return this.width; },
        marginTop: '10px',
        padding: '10px',
        fontSize: '1rem',
    },
    // #endregion
    
    //#region styles for menu panel elements
    
    //The following are also used elsewhere:
    //menu panel is also used in question panel
    //title is used for the text of the question being asked
    //rowbutton is used for the buttions that represent the possible answers

    //style for the element that holds the menu options.
    menuPanel: {
        width: '100%',
        maxWidth: '99%',
        height: '50%',
        maxHeight: '49%',
        marginTop: '0%',
        paddingTop: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginBottom: 'auto',
    },

    //style for the big text of the title
    title: {
        alignSelf: 'center',
        fontSize: '7rem',
        marginTop: '0px',
        marginBottom: '0px',
    },

    //style for the tagline
    subtitle: {
        alignSelf: 'center',
        fontSize: '2rem',
        marginTop: '0px',
        marginBottom: '0px',
    },

    //style for the button that plays the game
    playButton: {
        width: "400px",
        get height() { return pxStringHandler(this.width, (val) => val / 4); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '3.5rem',
    },

    //style for the two buttons underneath the play button
    rowButton: {
        width: "195px",
        get height() { return pxStringHandler(this.width, (val) => val/2 + 2); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '1.5rem',
    },
    // #endregion

    //#region styles for the asking question screen
    //styles for question panel elements
        gridButton: {
        width: "345px",
        get height() { return pxStringHandler(this.width, (val) => val / 2 + 2); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '1.5rem',
    },

    //styles for streak panel elements, ie the streak text at the bottom of the screen
    StreakPanel: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 16px',
        gap: '12px',
        width: '75%',
        margin: '0 auto 5px',
        flexDirection: 'row',
    },
    //#endregion

    questionTypeButton: {
        width: "600px",
        get height() { return pxStringHandler(this.width, (val) => val / 4); },
        get minWidth() { return this.width; },
        get minHeight() { return this.height; },
        padding: '10px',
        fontSize: '3.5rem',
    },
};

//This object represents an enum for the different program states.
const State = {
    menu: 0,
    login: 1,
    userPage: 2,
    createAccount: 3,
    listItem: 4, //list new item
    viewItems: 5,
    viewItem: 6,
    viewYourItem: 7,
    updateItemPrice: 8,
    addCatToItem: 10,
    removeCatFromItem: 11,
    purchaseItem: 12,
    reviewItem: 13,
    viewReviews: 14,
    viewReview: 15,
    failurePage: 16, //page in event of any type of error when viewing other pages
    advancedQueries: 17
}

//#region item functions
    //due to the 4 pregen products
    let itemIDCounter = 4;

    function getNextItemID() {
        itemIDCounter++;
        return itemIDCounter;
    }
//#endregion

//form is the funtion that index actually runs
function Form() {

    //#region area for react.usestates 
    //creates the activeindex variable for controlling the states for the single page
    const [activeIndex, setActiveIndex] = React.useState(State.menu);
    function SAIBasedOnItemOwnerShip(buttonID){
        const currentItem = items.getProductByID(buttonID);
        if(currentItem.seller == userInput.username)
        {
            setActiveIndex(State.viewYourItem);
        }else{
            setActiveIndex(State.viewItem);        }
    };
    const [pressedButtonID, setPressedButtonID] = React.useState(null);
    const [loginText, setLoginText] = React.useState("Please input username and password");
    function resetLoginText(){
        setLoginText("Please input username and password");
    }
    const [loginForm, setLoginForm] = React.useState({
        usernameInput: '',
        passwordInput: '',
        confirmPasswordInput: '',
        firstNameInput: '',
        lastNameInput: '',
        emailInput: '',
        phoneInput: ''
    });
    const [itemForm, setItemForm] = React.useState({
        title: '',
        description: '',
        price: '',
        categories: '',
    });
    const [reviewForm, setReviewForm] = React.useState({
        itemID: '',
        poster: '',
        revTitle: '',
        revText: '',
        rating: ''
    })
    const [updatePrice, setNewPrice] = React.useState('');
    const [changeCat, setNewCat] = React.useState('');
    //#endregion

    //#region dynamic button Stuff
    //needs to be here bc setActiveIndex
    function popbuttionListWithItems(){
        const buttons =[];
        const selectStmt = window.db.prepare(
            `SELECT * FROM Products`
        );
        const products = [];
        while (selectStmt.step()) {
            const product = selectStmt.getAsObject();
            products.push(product);
            buttons.push({id: product.itemID, label: product.title, onClick: () => {setPressedButtonID(product.itemID); SAIBasedOnItemOwnerShip(product.itemID);}});
        }
        selectStmt.free();
        return buttons;
    };

    function popRevList(){
        const buttons =[];
        const selectStmt = window.db.prepare(
            `SELECT * FROM Reviews`
        );
        const reviews = [];
        while (selectStmt.step()) {
            const review = selectStmt.getAsObject();
            reviews.push(review);
            buttons.push({
                id: `${review.itemID}:${review.poster}`,
                label: review.revText,
                onClick: () => {
                    setPressedButtonID(review.itemID);
                    setReviewForm((prev) => ({ ...prev, poster: review.poster }));
                    setActiveIndex(State.viewReview);
                }
            });
        }
        selectStmt.free();
        return buttons;
    };

    //#endregion

    //#region dropdown menu functions
    const [isOpen, setIsOpen] = React.useState(false);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const updateLoginForm = (event) => {
        const { name, value } = event.target;

        setLoginForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const updateItemForm = (event) => {
        const {name,value} = event.target;

        setItemForm((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const updateRevForm = (event) => {
        const { name, value } = event.target;

        setReviewForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const updatePriceForm = (event) => {
        setNewPrice(event.target.value);
    };

    const updateSetCat = (event) => {
        setNewCat(event.target.value);
    };
    //#endregion

    //content is a variable that holds the content to be returned so it can be passed into appshell once
    let content;

    //Uses custom panels and a state index to make a single page application.  States are obviously named.
    switch (activeIndex) {
        case State.menu:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <MenuPanel></MenuPanel>
                </React.Fragment>
            );
        break;
        case State.login:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {LoginPanel()}
                </React.Fragment>
            );
        break;
        case State.userPage:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <LoggedInUserPanel></LoggedInUserPanel>
                </React.Fragment>
            );
        break;
        case State.createAccount:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {CreateAccountPanel()}
                </React.Fragment>
            );
        break;
        case State.listItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {ListItemPanel()}
                </React.Fragment>
            );
        break;
        case State.viewItems:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewItemsPanel></ViewItemsPanel>
                </React.Fragment>
            );
        break;
        case State.viewItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewItemPanel></ViewItemPanel>
                </React.Fragment>
            );
        break;
                case State.viewItems:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewItemsPanel></ViewItemsPanel>
                </React.Fragment>
            );
        break;
        case State.viewReview:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewReviewPanel></ViewReviewPanel>
                </React.Fragment>
            );
        break;
        case State.viewReviews:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewReviewsPanel></ViewReviewsPanel>
                </React.Fragment>
            );
        break;
        case State.advancedQueries:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewAdvancedQueriesPanel></ViewAdvancedQueriesPanel>
                </React.Fragment>
            );
        break;
        case State.viewYourItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <ViewYourItemPanel></ViewYourItemPanel>
                </React.Fragment>
            );
        break;
        case State.updateItemPrice:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {UpdatePricePanel()}
                </React.Fragment>
            );
        break;
        case State.addCatToItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {AddCategoryPanel()}
                </React.Fragment>
            );  
        break;    
        case State.removeCatFromItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {RemoveCategoryPanel()}
                </React.Fragment>
            );  
        break;
        case State.purchaseItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <PurchaseItemPanel></PurchaseItemPanel>
                </React.Fragment>
            );
        break;
        case State.reviewItem:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                {ReviewItemPanel()}
                </React.Fragment>
            );
        break;
        case State.failurePage:
            content = (
                <React.Fragment>
                <ControlPanel></ControlPanel>
                <FailurePanel></FailurePanel>
                </React.Fragment>
            );
        break;
        default:
            content = (
                <React.Fragment>
                <ControlPanel />
                <h2>{errorText}</h2>
                </React.Fragment>
            );
            errorText = "Error: no matching state"
    }

    return <div style={styles.appShell}>{content}</div>;
 
    //#region functions for the different states.

    

    //#region logging in portion




    //#endregion

    //#region items panels

    function handleListItem(e) {
        e.preventDefault();
        const title = sanitizeInput(itemForm.title);
        const description = sanitizeInput(itemForm.description);
        const price = Number(itemForm.price);
        const categories = itemForm.categories
            .split(",")
            .map((category) => sanitizeInput(category.trim()))
            .filter(Boolean);
        if (!title || !description || itemForm.price === '' || !Number.isFinite(price)) {
            console.log("cannot add item, one or more null input: ", itemForm);
            return;
        }

        const addedItemID = items.addProduct(title, description, userInput.username, price, categories);
        if (addedItemID === null) {
            return;
        }

        setItemForm({ title: '', description: '', price: '', categories: '' });
        setActiveIndex(State.userPage);
    }



    function handleUpdatePrice(e) {
        e.preventDefault();

        const price = Number(updatePrice);
        if (updatePrice === '' || !Number.isFinite(price)) {
            console.log("cannot update price, NaN", updatePrice);
            return;
        }
        items.updateProdPrice(pressedButtonID, price);
        setNewPrice('');
        setActiveIndex(State.userPage);
    }


    function handleAddCat(e) {
        e.preventDefault();
        items.assignSingleCategoryToProduct(pressedButtonID, changeCat);
        setNewCat('');
        setActiveIndex(State.userPage);
    }


    function handleRemoveCat(e) {
        e.preventDefault();
        const tempCat = sanitizeInput(changeCat);
        items.removeCatProdRelation(pressedButtonID, tempCat);
        setNewCat('');
        setActiveIndex(State.userPage);
    }


    //#endregion
    
    
    //#region reviews

    function handleReview(e){
        e.preventDefault();
        setReviewForm(pressedButtonID, loginForm.usernameInput, reviewForm.revTitle, reviewForm.revText, reviewForm.rating);
        ClearForm();
    }

    function handleRevSubmit()
    {
        reviewForm.itemID = pressedButtonID;
        reviewForm.poster = userInput.username;
        console.log(reviewForm);
        if(!reviewForm.itemID || !reviewForm.poster || !reviewForm.revTitle || !reviewForm.revText || !reviewForm.rating)
        {
            console.log("cannot add review, one or more null input: ", reviewForm);
            setActiveIndex(State.reviewItem);
        }else{
        reviews.addReview(reviewForm.itemID, reviewForm.poster, sanitizeInput(reviewForm.revTitle), sanitizeInput(reviewForm.revText), Number(sanitizeInput(reviewForm.rating)));
        setActiveIndex(State.userPage);}
    }


    //#endregion

    function sanitizeInput(input) {
        const format = /[!@#$%^&*()_+-=[]{};':"\|,.<>\/?]+/;
        return input.replace(format, '');
    }

    function ClearForm() {
        setLoginForm({
            usernameInput: '',
            passwordInput: '',
            confirmPasswordInput: '',
            firstNameInput: '',
            lastNameInput: '',
            emailInput: '',
            phoneInput: ''
        });
    }

    //#region handler
    function handleSubmitLogin(e) {
        e.preventDefault();

        userInput.username = sanitizeInput(loginForm.usernameInput);
        userInput.password = sanitizeInput(loginForm.passwordInput);

        handleLogin();
        ClearForm();
    }

    function handleSubmitCreateAccount(e) {
        e.preventDefault();

        userInput.username = sanitizeInput(loginForm.usernameInput);
        userInput.password = sanitizeInput(loginForm.passwordInput);
        userInput.confirmPassword = sanitizeInput(loginForm.confirmPasswordInput);
        userInput.firstName = sanitizeInput(loginForm.firstNameInput);
        userInput.lastName = sanitizeInput(loginForm.lastNameInput);
        userInput.email = sanitizeInput(loginForm.emailInput);
        userInput.phone = sanitizeInput(loginForm.phoneInput);

        let result = handleCreateAccount();
        ClearForm();
        if (result === "Account created successfully") {
            setActiveIndex(State.userPage);
        } else {
            setActiveIndex(State.createAccount);
        }
    }

    async function  handleLogin(){
        let loginSuccess = await account.CheckLogin(userInput.username, userInput.password);
        if(loginSuccess == true){
            resetLoginText();
            setActiveIndex(State.userPage);
        } else {
            setLoginText("Invalid Input, try again.");
            setActiveIndex(State.login);
        }
    }

    function handleCreateAccount(e) {
        let createAccountSuccess = account.CreateAccount(
            userInput.username,
            userInput.password,
            userInput.confirmPassword,
            userInput.firstName,
            userInput.lastName,
            userInput.email,
            userInput.phone
        );
        return createAccountSuccess;
    }
}
