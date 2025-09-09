// const { PrismaClient } = require('@prisma/client');
// const Stripe = require("stripe");
// const bcrypt = require("bcrypt");
// const prisma = new PrismaClient();

// async function main() {
//   // Top-Level Categories
//   const police = await prisma.incident.create({
//     data: {
//       name: 'Police',
//       type: 'GENERIC',
//       expiryTime: 3600,
//       icon: ['🚓'], // Example
//     },
//   });

//   const traffic = await prisma.incident.create({
//     data: {
//       name: 'Traffic',
//       type: 'GENERIC',
//       expiryTime: 3600,
//       icon: ['🚗'],
//     },
//   });

//   const crash = await prisma.incident.create({
//     data: {
//       name: 'Crash',
//       type: 'GENERIC',
//       expiryTime: 3600,
//       icon: ['💥'],
//     },
//   });

//   const hazard = await prisma.incident.create({
//     data: {
//       name: 'Hazard',
//       type: 'GENERIC',
//       expiryTime: 3600,
//       icon: ['⚠️'],
//     },
//   });

//   const closure = await prisma.incident.create({
//     data: {
//       name: 'Closure',
//       type: 'ROAD_CLOSURE',
//       expiryTime: 3600,
//       icon: ['⛔'],
//     },
//   });

//   const blockedLane = await prisma.incident.create({
//     data: {
//       name: 'Blocked Lane',
//       type: 'GENERIC',
//       expiryTime: 3600,
//       icon:[ 'as'],
//     },
//   });

//   // Police Sub-categories
//   const subcategories = [
//     { name: 'General Duty', icon: ['👮'], parentId: police.id },
//     { name: 'Hidden', icon: ['🌲'], parentId: police.id },
//     { name: 'Unmarked/Detective', icon:[ '🕵️‍♂️'], parentId: police.id },
//     { name: 'Mobile Speed Camera', icon: ['📷'], parentId: police.id },
//     { name: 'Other Side', icon: ['↔️'], parentId: police.id },
//     { name: 'Mobile Phone Camera', icon: ['📱'], parentId: police.id },
//     { name: 'HighWay Patrol', icon: ['📱'], parentId: police.id },
//     { name: 'RBT', icon: ['📱'], parentId: police.id },
    

//     { name: 'Traffic', icon: ['👮'], parentId: traffic.id },
//     { name: 'Heavy', icon: ['🌲'], parentId:traffic.id },
//     { name: 'Stand Still', icon: ['🕵️‍♂️'], parentId: traffic.id },


//     { name: 'Crash', icon: ['👮'], parentId: crash.id },
//     { name: 'Pileup', icon: ['🌲'], parentId: crash.id },
//     { name: 'Other Side', icon: ['🕵️‍♂️'], parentId: crash.id },
    

//     { name: 'Hazard', icon: ['👮'], parentId: hazard.id },
//     { name: 'Construction', icon: ['🌲'], parentId: hazard.id },
//     { name: 'Car On Shoulder', icon: ['🕵️‍♂️'], parentId: hazard.id },
//     { name: 'Broken Traffic Light', icon: ['🕵️‍♂️'], parentId: hazard.id },
//     { name: 'Pothole', icon: ['🕵️‍♂️'], parentId: hazard.id },
//     { name: 'Object', icon: ['🕵️‍♂️'], parentId: hazard.id },
    

//     { name: 'Blocked Lane', icon: ['👮'], parentId: blockedLane.id },
//     { name: 'Left Lane', icon: ['🌲'], parentId: blockedLane.id },
//     { name: 'Side Lane', icon: ['🕵️‍♂️'], parentId: blockedLane.id },
//     { name: 'Center Lane', icon: ['🕵️‍♂️'], parentId: blockedLane.id }

//   ];

//   for (const sub of subcategories) {
//     await prisma.incident.create({
//       data: {
//         name: sub.name,
//         type: 'GENERIC',
//         expiryTime: 1800,
//         icon: sub.icon,
//         parentId: sub.parentId,
//       },
//     });
//   }

//   console.log('Nested incident categories seeded successfully!');



//    const users = [
//     { email: 'mpg1tsqinz@zvvzuv.com', password: 'testing',fullName:"test" },
//     { email: 'az@yopmail.com', password: 'Admin@123',fullName:"David" },
//     { email: 'gff@yopmail.com', password: 'gff',fullName:"henry" },
//     { email: 'Bilal@gmail.com', password: 'gff',fullName:"bilal" },
//   ];



//   for (const user of users) {
//     const hashedPassword = await bcrypt.hash(user.password, 10);
//      const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
//             if (!stripeSecretKey) {
//                 throw HttpError.internalServerError("something went wrong")
//             }
    
//             const stripe = new Stripe(stripeSecretKey);
//             const customer = await stripe.customers.create({
//                 email:user.email,
//                 name: user.fullName
//             });
//     await prisma.user.create({
//       data: {
//         email: user.email,
//         fullName:user.fullName,
//         password: hashedPassword,
//         stripeCustomerId:customer.id,
//         role: 'USER',
//         isEmailVerified: true,
//         isVerifiedByAdmin: true,
//         privacy: 'PUBLIC',
//         storiesPrivacy: 'PUBLIC',
//         createdAt: new Date(),
//         updatedAt: new Date(),
//       },
//     });
//     console.log(`Created user with email: ${user.email}`);
//   }
// }

// main()
//   .catch((e) => {
//     console.error(e);
//     process.exit(1);
//   })
//   .finally(() => prisma.$disconnect());
const { PrismaClient } = require('@prisma/client');
const Stripe = require("stripe");
const bcrypt = require("bcrypt");
const prisma = new PrismaClient();

async function main() {
  // Top-Level Categories
  
    const police = await prisma.incident.create({
    data: {
      name: 'Police',
      type: 'GENERIC',
      expiryTime: 3600,
      icon: ['🚓'], // Example
    },
  });

  const traffic = await prisma.incident.create({
    data: {
      name: 'Traffic',
      type: 'GENERIC',
      expiryTime: 3600,
      icon: ['🚗'],
    },
  });

  const crash = await prisma.incident.create({
    data: {
      name: 'Crash',
      type: 'GENERIC',
      expiryTime: 3600,
      icon: ['💥'],
    },
  });

  const hazard = await prisma.incident.create({
    data: {
      name: 'Hazard',
      type: 'GENERIC',
      expiryTime: 3600,
      icon: ['⚠️'],
    },
  });

  const closure = await prisma.incident.create({
    data: {
      name: 'Closure',
      type: 'ROAD_CLOSURE',
      expiryTime: 3600,
      icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1755772139/fourWays/pvfirgo61eupbrnrp6qs.png',""],
    },
  });

  const blockedLane = await prisma.incident.create({
    data: {
      name: 'Blocked Lane',
      type: 'GENERIC',
      expiryTime: 3600,
      icon:[ 'as'],
    },
  });

   

  const subcategories = [
    { name: 'General Duty', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754052012/fourWays/nvzcpj5usrwninhrevr9.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/cvlikt4imqxp15cgqw58.png"], parentId: police.id },
    { name: 'Hidden', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754051978/fourWays/ugpnjz9y01cb6ia3ypi5.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/ioejodrj9oeu17kewxqo.png"], parentId: police.id },
    { name: 'Unmarked/Detective', icon:[ 'https://res.cloudinary.com/dvar7cppo/image/upload/v1754051947/fourWays/aqurzzhl6yju6mj13iiz.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/yh7uw4ysxwyq927ejx59.png"], parentId: police.id },
    { name: 'Mobile Speed Camera', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754051718/fourWays/gsmnjasqdrikszd4gmtw.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/glkt0fsisvbbzwykfaxu.png"], parentId: police.id },
    { name: 'Other Side', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754050660/fourWays/urcp4boefokzlvw8ygln.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/gdqsiwcbza2er127iosd.png"], parentId: police.id },
    { name: 'Mobile Phone Camera', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754051913/fourWays/o6qernv1r5eogwj96kmi.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/ujlwkubecb3pgtvlovgo.png"], parentId: police.id },
    { name: 'HighWay Patrol', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754052049/fourWays/wywfoniauwpfggxlt3vx.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/gcdrtmsss6juz2vngt37.png"], parentId: police.id },
    { name: 'RBT', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754051774/fourWays/b04kc87atqwuseadojbb.png', "https://res.cloudinary.com/dvar7cppo/image/upload/v1754371606/fourWays/b4qibygubkrv9dwdelso.png"], parentId: police.id },
    

    { name: 'Traffic', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127464/fourWays/eeitzgfzkev9cxzxoxim.png' , ""], parentId: traffic.id },
    { name: 'Heavy', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127393/fourWays/ztw93rpt8l41eiipgkyx.png' , ""], parentId:traffic.id },
    { name: 'Stand Still', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127434/fourWays/yw1qs3zwezjvkinojzyp.png' , ""], parentId: traffic.id },


    { name: 'Crash', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127579/fourWays/gmhnqpy7hlrfpzbhqg9o.png' , ""], parentId: crash.id },
    { name: 'Pileup', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127606/fourWays/xsjflbsezf428zui7jwl.png' , ""], parentId: crash.id },
    { name: 'Other Side', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127633/fourWays/th7f0haa26fbubyqoyot.png' , ""], parentId: crash.id },
    

    { name: 'Hazard', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127713/fourWays/ht4xkoiawxrlfhhklx6s.png' , ""], parentId: hazard.id },
    { name: 'Construction', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127749/fourWays/nokkqyjhds9iey9ckfvp.png' , ""], parentId: hazard.id },
    { name: 'Car On Shoulder', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127788/fourWays/gjk3vsndzgmtrwezegqm.png' , ""], parentId: hazard.id },
    { name: 'Broken Traffic Light', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127850/fourWays/kixhpec5ubhmkhzrjkal.png' , ""], parentId: hazard.id },
    { name: 'Pothole', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127883/fourWays/rmvp22yyrxpbuoolpkrw.png' , ""], parentId: hazard.id },
    { name: 'Object', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754127924/fourWays/zwhdtl8jhyyfepef8uit.png' , ""], parentId: hazard.id },
    

    { name: 'Blocked Lane', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134239/fourWays/ytzktk8q74rgyc9ryjpi.png' , " "], parentId: blockedLane.id },
    { name: 'Left Lane', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134239/fourWays/ylpsuih9nwa1juetoqoq.png' , " "], parentId: blockedLane.id },
    { name: 'Side Lane', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134239/fourWays/zq8rtv84xtexkyfq0rgl.png' , " "], parentId: blockedLane.id },
    { name: 'Center Lane', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134239/fourWays/lnib78bjxgyjgsj96h9q.png' , " "], parentId: blockedLane.id },

   
  ];
//test
  for (const sub of subcategories) {
    await prisma.incident.create({
      data: {
        name: sub.name,
        type: 'GENERIC',
        expiryTime: 1800,
        icon: sub.icon,
        parentId: sub.parentId,
      },
    });
  }

  console.log('Nested incident categories seeded successfully!');

   const badWeather = await prisma.incident.create({
    data: {
      name: 'Bad Weather',
      type: 'GENERIC',
      expiryTime: 3600,
      icon:[ 'BW'],
    },
  });
const subcategoriesBadWeather = [
   { name: 'Bad Weather', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134400/fourWays/picteffanrqqd1dqoi9r.png' , " "], parentId: badWeather.id },
    { name: 'Slippery Road', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134400/fourWays/zs6eisbmlr7pcmctpaqd.png' , " "], parentId: badWeather.id },
    { name: 'Flood', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134400/fourWays/yw437uk0uy43fog6figf.png' , " "], parentId: badWeather.id },
    { name: 'Unpowered Road', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134400/fourWays/hfjls6uhbtilmr3t2ztn.png' , " "], parentId: badWeather.id },
    { name: 'Fog', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134611/fourWays/kxjhfrnmf7znx6qnlknn.png' , " "], parentId: badWeather.id },
    { name: 'Ice Road', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754134400/fourWays/a2dpf3gtj5fzdyyvbpom.png' , " "], parentId: badWeather.id }

]

 for (const sub of subcategoriesBadWeather) {
    await prisma.incident.create({
      data: {
        name: sub.name,
        type: 'GENERIC',
        expiryTime: 1800,
        icon: sub.icon,
        parentId: sub.parentId,
      },
    });
  }
console.log("badWeather seeded!")



const roadSide = await prisma.incident.create({
    data: {
      name: 'Roadside Help',
      type: 'GENERIC',
      expiryTime: 3600,
      icon:['https://res.cloudinary.com/dvar7cppo/image/upload/v1754897625/fourWays/glw4nnrlnjfmj95qnhzw.png'],
    },
  });
const subcategoriesroadSide = [
   { name: 'Battery Issue', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754897625/fourWays/bkmkwqiv8zobhco3chat.png' , " "], parentId: roadSide.id },
    { name: 'Flat Tire', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754897625/fourWays/nxn3uuowgyzab0vosjq1.png' , " "], parentId: roadSide.id },
    { name: 'Medical Issue', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754897625/fourWays/kbzfmiejqoos5n1b52rr.png' , " "], parentId: roadSide.id },
    { name: 'Other', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754897625/fourWays/glw4nnrlnjfmj95qnhzw.png' , " "], parentId: roadSide.id },
    { name: 'Out Of Gas', icon: ['https://res.cloudinary.com/dvar7cppo/image/upload/v1754897625/fourWays/oon4gdmqzewhgvzwip0p.png' , " "], parentId: roadSide.id },

]

 for (const sub of subcategoriesroadSide) {
    await prisma.incident.create({
      data: {
        name: sub.name,
        type: 'GENERIC',
        expiryTime: 1800,
        icon: sub.icon,
        parentId: sub.parentId,
      },
    });
  }
console.log("badWeather seeded!")
   const users = [
    { email: 'mpg1tsqinz@zvvzuv.com', password: 'testing',fullName:"test" },
    { email: 'az@yopmail.com', password: 'Admin@123',fullName:"David" },
    { email: 'gff@yopmail.com', password: 'gff',fullName:"henry" },
    { email: 'Bilal@gmail.com', password: 'gff',fullName:"bilal" },
  ];



  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
     const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
            if (!stripeSecretKey) {
                throw HttpError.internalServerError("something went wrong")
            }
    
            const stripe = new Stripe(stripeSecretKey);
            const customer = await stripe.customers.create({
                email:user.email,
                name: user.fullName
            });
    await prisma.user.create({
      data: {
        email: user.email,
        fullName:user.fullName,
        password: hashedPassword,
        stripeCustomerId:customer.id,
        role: 'USER',
        isEmailVerified: true,
        isVerifiedByAdmin: true,
        privacy: 'PUBLIC',
        storiesPrivacy: 'PUBLIC',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
    console.log(`Created user with email: ${user.email}`);
  }

   const badges = [
    {
      name: 'Explorer',
      img: 'https://example.com/images/explorer.png',
      tot_levels: 10,
    },
    {
      name: 'Incident',
      img: 'https://example.com/images/incident.png',
      tot_levels: 10,
    },
    {
      name: 'Validation',
      img: 'https://example.com/images/validation.png',
      tot_levels: 10,
    },
    {
      name: 'MapChat',
      img: 'https://example.com/images/mapchat.png',
      tot_levels: 10,
    },
    {
      name: 'Events',
      img: 'https://example.com/images/events.png',
      tot_levels: 10,
    },
  ];

  for (const badge of badges) {
    await prisma.badge.upsert({
      where: { name: badge.name },
      update: {},
      create: badge,
    });
  }

  console.log('Badges seeded.');

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
