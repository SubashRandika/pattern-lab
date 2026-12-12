export const recipes = [{ name: 'Soup', minutes: 30 }, { name: 'Bread', minutes: 90 }, { name: 'Salad', minutes: 10 }]

export const describe = (name: string) => {
  const recipe = recipes.find((r) => r.name === name)
  return recipe ? `${recipe.name} takes ${recipe.minutes} minutes` : 'Choose a recipe'
}
