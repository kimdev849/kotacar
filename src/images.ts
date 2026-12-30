const U = (id: string, w = 1600, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`

export const images = {
  hero: U('photo-1485291571150-772bcfc10da5', 1800),
  about: U('photo-1494976388531-d1058494cdd8', 1200),
  categories: {
    // Verified Wikimedia Commons photos matching each vehicle type.
    sedan:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/2022_Toyota_Camry_SE_Standard_Package_in_Celestial_Silver_Metallic%2C_Front_Left.jpg/960px-2022_Toyota_Camry_SE_Standard_Package_in_Celestial_Silver_Metallic%2C_Front_Left.jpg',
    suv:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_Tucson_%28NX4%29_1X7A0424.jpg/960px-Hyundai_Tucson_%28NX4%29_1X7A0424.jpg',
    pickup:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/2020_Toyota_Hilux_E_%28front_left_side_view%29.jpg/960px-2020_Toyota_Hilux_E_%28front_left_side_view%29.jpg',
    van:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/TOYOTA_HIACE_%28H200%29_China.jpg/960px-TOYOTA_HIACE_%28H200%29_China.jpg',
  },
  mobile: {
    // placeholder screens - replace with official mockups
  },
}