class Api::GoalsController < ApplicationController
  def index
    @goals = current_account.goals
    @goals = @goals.where(status: params[:status]) if params[:status].present?
    render json: @goals
  end

  def show
  end

  def edit
  end

  def create
    # 該当アカウントの現在の最大 goal_no を取得し、+1 する
    max_goal_no = current_account.goals.maximum(:goal_no) || 0
    goal_no = max_goal_no + 1

    @goal = current_account.goals.build(goal_params.merge(goal_no: goal_no))

    if @goal.save
      render json: @goal, status: :created
    else
      render json: { errors: @goal.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def goal_params
    params.require(:goal).permit(:title, :description, :status)
  end

  def update
  end
end
