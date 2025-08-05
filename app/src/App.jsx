import { useEffect, useState } from 'react';
import styled from 'styled-components'
import SearchResult from './components/SearchResult/SearchResult';

export const BASE_URL = "http://localhost:9000";

const App = () => {

  const [data, setData] = useState(null);
  const [filterData, setFilterData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBtn, setSelectedBtn] = useState("all");
 
  useEffect(()=>{
     const fetchFoodData = async () =>{
      setLoading(true);

      try{
        const response = await fetch(BASE_URL); //fetch is used to get data from an api
        const json =  await response.json();
        setFilterData(json);
        setData(json);
        setLoading(false);
        console.log(json);
      }catch(error){
        setError("Unable to fetch data");
      }
    }
    fetchFoodData();
  }, []);  //[] -> it is an dependency array used to fetch data only once 
  
  const searchFood = (e) => {

  
    const searchValue = e.target.value;
    console.log(searchValue);
    if(searchValue == ""){
      setFilterData(null);

    }
    const filter = data?.filter((food)=> food.name.toLowerCase().includes(searchValue.toLowerCase()));
    setFilterData(filter);
  }

  const filterFood = (type) =>{
    if(type == "all"){
      setFilterData(data);
      setSelectedBtn("all");
      return;
    }
    const filter = data?.filter((food)=> food.type.toLowerCase().includes(type.toLowerCase()));
    setFilterData(filter);
    setSelectedBtn(type);

  }

  const filterBtns = [
    {
      name: "All",
      type:"all",
    },
    {
      name: "Breakfast",
      type:"breakfast",
    },
    {
      name: "Lunch",
      type:"lunch",
    },
    {
      name: "Dinner",
      type:"dinner",
    },
  ];

  

  if(error) return <div>{error}</div>
  if(loading) return <div>Loading...</div>

  return (
    <> 
  <Container>
    <TopContainer>
      <div className="logo">
        <img src="logo.svg" alt="logo" />
      </div>

      <div className="search">
        <input onChange ={searchFood} placeholder='Search Food' type="text" />
      </div>
    </TopContainer>
    <FilterContainer>
      {filterBtns.map((value)=>(
        <Button key={value.name} onClick={() => filterFood(value.type)}>
          {value.name}
        </Button>
      ))}
      
    </FilterContainer>
    
    
  </Container>
  <SearchResult data={filterData}/>
  </>  
);
};

export default App;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;

`

const TopContainer = styled.section`
  height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  align-items: center;

  .search{
    input{
      background-color: transparent;
      border: 1px solid red;
      color: white;
      height: 40px;
      font-size: 16px;
      border-radius: 5px;
      padding:0 10px;
    }
  }
  @media (0<width<600px){
    flex-direction: column;
    height: 120px;
  }
`;
const FilterContainer = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  color: white;
  padding-bottom: 30px;
`;

export const Button = styled.button`
  padding: 6px 12px;
  border-radius: 5px;
  background-color: #ff4343;
  border: none;
  cursor: pointer;
  
  &:hover{
    background-color: #ea1f1f;
  }
`;