 export const API_KEY = 'AIzaSyCiqmI1rRjJ9m0bBtNnxcu14HSEghH9znk';

 export const value_converter = (value) => {
    if(value>=1000000){
        return Math.floor(value/1000000) + "M";
    }

    else if(value>=1000)
    {
        return Math.floor(value/1000) + "K";
    }
    else{
        return value;
    }
 }
