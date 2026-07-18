import prisma from "../../prismaClient.js";

const createPost = async (req, res) => {
  try {
    const { title, content, userid } = req.body;

    const existUser = await prisma.user.findUnique({
      where: {
        id: Number(userid),
      },
    });

    if (!existUser) {
      return res.status(404).json({
        success: false,
        message: "User not exist",
      });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        author: {
          connect: {
            id: Number(userid),
          },
        },
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: "Post Create Successfully",
      post: post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getPost = async (req, res) => {
  try {
    const id = req.params.id;

    const postExist = await prisma.post.findUnique({
      where: {
        id: Number(id),
      },
      include:{
        author: true
      }
    });

    // console.log("Post ", postExist);
    

    if (!postExist) {
      return res.status(404).json({
        success: false,
        message: "Post not exist",
      });
    }

    delete postExist.author.password


    res.status(200).json({
      success: true,
      message: "Post Fetch Successfully",
      post: postExist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllPost = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;
        const search = req.query.search || "";

        const skip = (page - 1) * limit;

        const posts = await prisma.post.findMany({
            where: {
                content: {
                    contains: search,
                    mode: "insensitive"
                }
            },
            skip: skip,
            take: limit,
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });

        res.status(200).json({
            success: true,
            message: "Posts fetched successfully",
            currentPage: page,
            limit: limit,
            totalPosts: posts.length,
            data: posts
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const updatePost = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, content } = req.body;

    const postExist = await prisma.post.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!postExist) {
      return res.status(404).json({
        success: false,
        message: "Post not exist",
      });
    }

    const postUpdate = await prisma.post.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
        content,
      },
    });

    res.status(200).json({
      success: true,
      message: "Post Update Successfully",
      post: postUpdate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deletePost = async (req, res) => {
  try {
    const id = req.params.id;

    const postExist = await prisma.post.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!postExist) {
      return res.status(404).json({
        success: false,
        message: "Post not found.",
      });
    }

    const deletedPost = await prisma.post.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Post Delete Successfully",
      post: deletedPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export { createPost, getPost, getAllPost, updatePost, deletePost}