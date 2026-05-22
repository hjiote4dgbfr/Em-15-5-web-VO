const Header = () =>{
  return (
    <div style={{ backgroundColor: '#002044', padding: '20px', textAlign: 'center' }}>
        <h1>Welcome to My Site</h1>
        <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/blog">Blog</a>
            <a href="/blogs">Blogs</a>
            <a href="/login">Login</a>
            <a href="/product">Product</a>
            <a href="/productlist">ProductList</a>
            <a href="/registration">Registration</a>
        </nav>
    </div>
  )
};


export default Header;