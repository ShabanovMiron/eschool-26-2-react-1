const CategorySelect = ({onCategoryChange, value}) => {

    const categories = [
      { value: "wisdom", label: "Мудрость" },
      { value: "love", label: "Любовь" },
      { value: "humor", label: "Юмор" },
      { value: "freedom", label: "Свобода" },
      { value: "art", label: "Искусство" },
      { value: "", label: "Любая" },
    ];


    return (
        <>  
            <select
                value={value}
                onChange={(event) => {
                    onCategoryChange(event.currentTarget.value)
                }}
            >
                Выберите категорию
            {categories.map(category => 
                {  
                    return (
                        <option
                            key={category.value}
                            value={category.value}
                        >
                            {category.label}
                        </option>
                    )
                })
            }
            </select>       
        </>
    )
}

export default CategorySelect