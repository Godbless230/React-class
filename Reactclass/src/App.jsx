 import ProfileCard from "./components/ProfileCard";


   function App() {
     return (
       <div>
      

         <div style={{ display: "flex" }}>
           <ProfileCard
             name="Oge Eucharia"
             age="24"
             country="Nigeria"
             image="https://randomuser.me/api/portraits/women/44.jpg"
           />


   <ProfileCard
             name="Godbless Igoroko"
             age="29"
             country="USA"
             image="https://randomuser.me/api/portraits/men/32.jpg"
           />

           <ProfileCard
             name="Maria Silva"
             age="27"
             country="Brazil"
             image="https://randomuser.me/api/portraits/women/55.jpg"
           />
         </div>

         
       </div>
     );
   }

  export default App;